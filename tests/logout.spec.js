const { test, expect } = require('../fixtures/baseFixtures');

test.describe('Logout', () => {
  test('TC_04_Login_Logout - logout redirects to login page', async ({ loggedInPage, dashboardPage, loginPage, page }) => {
    await dashboardPage.logout();
    await expect(page).toHaveURL(/auth\/login/);
    await expect(loginPage.loginButton).toBeVisible();
  });
});
