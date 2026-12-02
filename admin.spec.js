const { test, expect } = require('../fixtures/baseFixtures');
const { uniqueSuffix } = require('../utils/helpers');
const data = require('../test-data/adminData.json');

test.describe('Admin - User Management (Member 3)', () => {
  test('TC_18_Admin_AddUser - add a new ESS user for an existing employee', async ({
    loggedInPage, dashboardPage, pimPage, adminPage,
  }) => {
    test.setTimeout(120000);
    const page = loggedInPage;
    const suffix = uniqueSuffix();
    const firstName = `Hira${suffix}`;
    const username = `m3user_${suffix}`;

    // Precondition: an employee without a user account exists (created through PIM).
    await pimPage.openAddEmployee(dashboardPage);
    await pimPage.fillEmployee({ firstName, middleName: '', lastName: 'Automation' });
    await pimPage.save();
    await expect(page).toHaveURL(/\/pim\/viewPersonalDetails\//, { timeout: 30000 });

    await adminPage.openAddUser(dashboardPage);
    await adminPage.addUser({
      role: data.newUser.role,
      employeeName: firstName,
      status: data.newUser.status,
      username,
      password: data.newUser.password,
    });
    await expect(page).toHaveURL(/\/admin\/viewSystemUsers/, { timeout: 30000 });

    // The new user must be listed.
    await adminPage.searchByUsername(username);
    await expect(adminPage.resultRows).toHaveCount(1, { timeout: 20000 });
    await expect(adminPage.resultRows.first()).toContainText(username);
  });

  test('TC_19_Admin_SearchUser - search an existing user by username', async ({
    loggedInPage, dashboardPage, adminPage,
  }) => {
    await adminPage.openUsers(dashboardPage);
    await adminPage.searchByUsername(data.searchUsername);

    await expect(adminPage.resultRows.first()).toBeVisible();
    await expect(adminPage.resultRows.first()).toContainText(data.searchUsername);
  });

  test('TC_21_Admin_EmptyUserForm - saving an empty Add User form is rejected', async ({
    loggedInPage, dashboardPage, adminPage,
  }) => {
    const page = loggedInPage;
    await adminPage.openAddUser(dashboardPage);
    await adminPage.saveButton.click();

    await expect(adminPage.fieldError('Employee Name')).toHaveText(data.messages.required);
    await expect(adminPage.fieldError('Username')).toHaveText(data.messages.required);
    await expect(page).toHaveURL(/\/admin\/saveSystemUser/);
  });

  test('TC_22_Admin_DuplicateUsername - existing username is rejected', async ({
    loggedInPage, dashboardPage, adminPage,
  }) => {
    const page = loggedInPage;
    await adminPage.openAddUser(dashboardPage);
    await adminPage.fillUsername(data.existingUsername);

    await expect(adminPage.fieldError('Username')).toHaveText(data.messages.alreadyExists);
    await expect(page).toHaveURL(/\/admin\/saveSystemUser/);
  });

  test('TC_24_Admin_PasswordMinLength - password boundary 6 (rejected) and 7 (accepted) characters', async ({
    loggedInPage, dashboardPage, adminPage,
  }) => {
    const { belowMin, atMin, minLength } = data.passwordBoundary;
    expect(belowMin).toHaveLength(minLength - 1);
    expect(atMin).toHaveLength(minLength);

    await adminPage.openAddUser(dashboardPage);

    // Just below the minimum: validation message expected.
    await adminPage.passwordInput.fill(belowMin);
    await expect(adminPage.fieldError('Password')).toContainText(data.messages.passwordTooShort);

    // Exactly at the minimum: the length error must disappear.
    await adminPage.passwordInput.fill(atMin);
    await expect(adminPage.fieldError('Password')).toHaveCount(0);
  });
});
