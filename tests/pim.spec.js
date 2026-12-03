const { test, expect } = require('../fixtures/baseFixtures');
const { uniqueSuffix } = require('../utils/helpers');
const data = require('../test-data/pimData.json');

// Unique values avoid collisions on the shared public demo site and on retries.
function uniqueEmployee(prefix = 'Test') {
  const suffix = uniqueSuffix();
  return {
    firstName: `${prefix}${suffix}`,
    lastName: data.lastName,
    employeeId: `9${suffix}`,
  };
}

/** The profile page opens and shows the name that was entered. */
async function expectEmployeeCreated(page, pim, { firstName, lastName }) {
  await expect(page).toHaveURL(/\/pim\/viewPersonalDetails\//, { timeout: 30000 });
  await expect(pim.firstNameInput).toHaveValue(firstName, { timeout: 30000 });
  await expect(pim.lastNameInput).toHaveValue(lastName, { timeout: 30000 });
}

test.describe('PIM - Employee Management (Member 2)', () => {
  test('TC_10_PIM_AddEmployee_Valid - add an employee with valid details', async ({
    loggedInPage, dashboardPage, pimPage,
  }) => {
    const page = loggedInPage;
    const employee = uniqueEmployee('Ali');
    await pimPage.openAddEmployee(dashboardPage);

    await pimPage.fillEmployee({ ...employee, middleName: data.middleName });
    await pimPage.save();

    await expectEmployeeCreated(page, pimPage, employee);
  });

  test('TC_11_PIM_AddEmployee_NoMiddleName - add an employee without a middle name', async ({
    loggedInPage, dashboardPage, pimPage,
  }) => {
    const page = loggedInPage;
    const employee = uniqueEmployee('Sara');
    await pimPage.openAddEmployee(dashboardPage);

    await pimPage.fillEmployee({ ...employee, middleName: '' });
    await pimPage.save();

    await expectEmployeeCreated(page, pimPage, employee);
  });

  test('TC_12_PIM_AddEmployee_WithLogin - add an employee with login credentials', async ({
    loggedInPage, dashboardPage, pimPage,
  }) => {
    const page = loggedInPage;
    const employee = uniqueEmployee('Usman');
    await pimPage.openAddEmployee(dashboardPage);

    await pimPage.fillEmployee({ ...employee, middleName: '' });
    await pimPage.enableLoginDetails();
    await pimPage.fillLoginDetails({
      username: `pim_user_${uniqueSuffix()}`,
      password: data.loginPassword,
      status: 'Enabled',
    });
    await pimPage.save();

    await expectEmployeeCreated(page, pimPage, employee);
  });

  test('TC_13_PIM_AddEmployee_BlankFirstName - blank First Name is rejected', async ({
    loggedInPage, dashboardPage, pimPage,
  }) => {
    const page = loggedInPage;
    const employee = uniqueEmployee();
    await pimPage.openAddEmployee(dashboardPage);

    await pimPage.fillEmployee({ ...employee, firstName: '', middleName: '' });
    await pimPage.save();

    await expect(pimPage.nameError('firstName')).toHaveText(data.messages.required);
    await expect(page).toHaveURL(/\/pim\/addEmployee/);
  });

  test('TC_14_PIM_AddEmployee_BlankLastName - blank Last Name is rejected', async ({
    loggedInPage, dashboardPage, pimPage,
  }) => {
    const page = loggedInPage;
    const employee = uniqueEmployee();
    await pimPage.openAddEmployee(dashboardPage);

    await pimPage.fillEmployee({ ...employee, middleName: '', lastName: '' });
    await pimPage.save();

    await expect(pimPage.nameError('lastName')).toHaveText(data.messages.required);
    await expect(page).toHaveURL(/\/pim\/addEmployee/);
  });

  test('TC_15_PIM_AddEmployee_DuplicateEmployeeId - duplicate Employee ID is rejected', async ({
    loggedInPage, dashboardPage, pimPage,
  }) => {
    const page = loggedInPage;
    const employee = uniqueEmployee('Duplicate');
    await pimPage.openAddEmployee(dashboardPage);

    // Create the first employee in this test so the duplicate ID is guaranteed to exist.
    await pimPage.fillEmployee({ ...employee, middleName: '' });
    await pimPage.save();
    await expectEmployeeCreated(page, pimPage, employee);

    // Open Add Employee again and reuse the exact same ID.
    await pimPage.openAddEmployee(dashboardPage);
    await pimPage.fillEmployee({
      firstName: `Second${uniqueSuffix()}`,
      middleName: '',
      lastName: 'Duplicate',
      employeeId: employee.employeeId,
    });
    await pimPage.save();

    await expect(pimPage.requiredMessages).toContainText(data.messages.duplicateId);
    await expect(page).toHaveURL(/\/pim\/addEmployee/);
  });

  test('TC_16_PIM_FirstNameMax_30 - First Name with exactly 30 characters is accepted', async ({
    loggedInPage, dashboardPage, pimPage,
  }) => {
    const page = loggedInPage;
    const employee = { ...uniqueEmployee(), firstName: data.firstNameMax };
    expect(employee.firstName).toHaveLength(30);
    await pimPage.openAddEmployee(dashboardPage);

    await pimPage.fillEmployee({ ...employee, middleName: '' });
    await expect(pimPage.firstNameInput).toHaveValue(employee.firstName);
    await pimPage.save();

    await expectEmployeeCreated(page, pimPage, employee);
  });

  test('TC_17_PIM_FirstNameOverMax_31 - First Name with 31 characters is rejected', async ({
    loggedInPage, dashboardPage, pimPage,
  }) => {
    const page = loggedInPage;
    const employee = { ...uniqueEmployee(), firstName: data.firstNameOverMax };
    expect(employee.firstName).toHaveLength(31);
    await pimPage.openAddEmployee(dashboardPage);

    await pimPage.fillEmployee({ ...employee, middleName: '' });
    await pimPage.save();

    await expect(pimPage.nameError('firstName')).toContainText(data.messages.tooLong);
    await expect(page).toHaveURL(/\/pim\/addEmployee/);
  });
});
