const { test, expect } = require('../fixtures/baseFixtures');
const data = require('../test-data/loginData.json');

test.describe('Dashboard & navigation', () => {
  test('TC_02_Login_Dashboard - dashboard widgets are displayed', async ({ loggedInPage, dashboardPage }) => {
    await expect(dashboardPage.heading).toHaveText('Dashboard');
    for (const title of data.expectedDashboardWidgets) {
      await expect(dashboardPage.widgetTitles.filter({ hasText: title })).toBeVisible();
    }
  });

  test('TC_03_Login_Navigation - navigate back to Dashboard via side menu', async ({ loggedInPage, dashboardPage, page }) => {
    await dashboardPage.openMenu('PIM');
    await expect(page).toHaveURL(/pim/, { timeout: 30000 });
    await expect(dashboardPage.heading).toHaveText('PIM', { timeout: 30000 });

    await dashboardPage.openMenu('Dashboard');
    await expect(page).toHaveURL(/dashboard/, { timeout: 30000 });
    await expect(dashboardPage.heading).toHaveText('Dashboard', { timeout: 30000 });
  });
});
