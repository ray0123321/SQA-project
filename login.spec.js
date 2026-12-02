const { test, expect } = require('../fixtures/baseFixtures');
const env = require('../config/env');
const data = require('../test-data/loginData.json');
const { repeatChar } = require('../utils/helpers');

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('TC_01_Login_Valid - login with valid credentials', async ({ loginPage, dashboardPage, page }) => {
    await loginPage.login(env.validUser.username, env.validUser.password);
    await expect(page).toHaveURL(/dashboard/);
    await expect(dashboardPage.heading).toHaveText('Dashboard');
  });

  test('TC_05_Login_InvalidUsername - invalid username is rejected', async ({ loginPage, page }) => {
    await loginPage.login(data.invalidUsername.username, data.invalidUsername.password);
    await expect(loginPage.errorAlert).toHaveText(data.messages.invalidCredentials);
    await expect(page).toHaveURL(/auth\/login/);
  });

  test('TC_06_Login_InvalidPassword - invalid password is rejected', async ({ loginPage, page }) => {
    await loginPage.login(data.invalidPassword.username, data.invalidPassword.password);
    await expect(loginPage.errorAlert).toHaveText(data.messages.invalidCredentials);
    await expect(page).toHaveURL(/auth\/login/);
  });

  test('TC_07_Login_EmptyFields - both fields empty shows required messages', async ({ loginPage, page }) => {
    await loginPage.loginButton.click();
    await expect(loginPage.requiredMessages).toHaveCount(2);
    await expect(loginPage.requiredMessages.first()).toHaveText(data.messages.required);
    await expect(page).toHaveURL(/auth\/login/);
  });

  test('TC_08_Login_EmptyPassword - empty password shows required message', async ({ loginPage, page }) => {
    await loginPage.usernameInput.fill(env.validUser.username);
    await loginPage.loginButton.click();
    await expect(loginPage.requiredMessages).toHaveCount(1);
    await expect(loginPage.requiredMessages.first()).toHaveText(data.messages.required);
    await expect(page).toHaveURL(/auth\/login/);
  });

  test('TC_09_Login_UsernameLengthBoundary - username with 0, 1 and 256 characters', async ({ loginPage, dashboardPage, page }) => {
    // 0 characters (below the minimum): username is required.
    await loginPage.passwordInput.fill(env.validUser.password);
    await loginPage.loginButton.click();
    await expect(loginPage.requiredMessages).toHaveCount(1);
    await expect(loginPage.requiredMessages.first()).toHaveText(data.messages.required);
    await expect(page).toHaveURL(/auth\/login/);

    // 1 character (minimum): the form accepts it (no "Required"), credentials are rejected.
    await loginPage.goto();
    await loginPage.login(repeatChar(1), env.validUser.password);
    await expect(loginPage.errorAlert).toHaveText(data.messages.invalidCredentials);
    await expect(loginPage.requiredMessages).toHaveCount(0);

    // 256 characters (far above any normal length): login must not be granted, page stays usable.
    await loginPage.goto();
    await loginPage.login(repeatChar(data.longUsernameLength), env.validUser.password);
    await expect(loginPage.errorAlert).toBeVisible();
    await expect(page).toHaveURL(/auth\/login/);
    await expect(loginPage.loginButton).toBeVisible();
    await expect(dashboardPage.heading).toHaveCount(0);
  });
});
