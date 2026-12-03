const base = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const DashboardPage = require('../pages/DashboardPage');
const PIMPage = require('../pages/PIMPage');
const AdminPage = require('../pages/AdminPage');
const RecruitmentPage = require('../pages/RecruitmentPage');
const env = require('../config/env');

/**
 * Custom fixtures:
 *  - loginPage / dashboardPage : ready page objects
 *  - pimPage                   : page object for Member 2's PIM module
 *  - adminPage / recruitmentPage : page objects for Member 3's modules
 *  - loggedInPage              : opens the site and logs in with valid credentials
 */
exports.test = base.test.extend({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },
  pimPage: async ({ page }, use) => {
    await use(new PIMPage(page));
  },
  adminPage: async ({ page }, use) => {
    await use(new AdminPage(page));
  },
  recruitmentPage: async ({ page }, use) => {
    await use(new RecruitmentPage(page));
  },
  loggedInPage: async ({ page, loginPage, dashboardPage }, use) => {
    await loginPage.goto();
    await loginPage.login(env.validUser.username, env.validUser.password);
    await base.expect(dashboardPage.heading).toHaveText('Dashboard');
    await use(page);
  },
});
exports.expect = base.expect;
