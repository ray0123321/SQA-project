/** Page Object for the Dashboard + common header/side menu. */
class DashboardPage {
  constructor(page) {
    this.page = page;
    this.heading = page.locator('.oxd-topbar-header-breadcrumb h6');
    this.widgetTitles = page.locator('.orangehrm-dashboard-widget-name');
    this.profileMenu = page.locator('.oxd-userdropdown-tab');
    this.logoutLink = page.getByRole('menuitem', { name: 'Logout' });
  }

  sideMenu(name) {
    return this.page.locator('.oxd-main-menu-item', { hasText: name });
  }

  async openMenu(name) {
    const item = this.sideMenu(name).first();
    // The demo site can be slow: wait until the side menu has rendered after a page change.
    await item.waitFor({ state: 'visible', timeout: 30000 });
    await item.click();
  }

  async logout() {
    await this.profileMenu.click();
    await this.logoutLink.click();
  }
}

module.exports = DashboardPage;
