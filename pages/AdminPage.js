/** Page Object for OrangeHRM Admin > User Management > Users. */
class AdminPage {
  constructor(page) {
    this.page = page;
    this.addButton = page.getByRole('button', { name: 'Add' });
    this.searchButton = page.getByRole('button', { name: 'Search', exact: true });
    this.saveButton = page.getByRole('button', { name: 'Save', exact: true });
    this.resultRows = page.locator('.oxd-table-body .oxd-table-card');
    this.passwordInputs = page.locator('input[type="password"]');
    this.passwordInput = this.passwordInputs.nth(0);
    this.confirmPasswordInput = this.passwordInputs.nth(1);
  }

  /** Input group (label + control + error message) for a visible label. */
  field(label) {
    return this.page
      .locator('.oxd-input-group')
      .filter({ has: this.page.getByText(label, { exact: true }) });
  }

  fieldError(label) {
    return this.field(label).locator('.oxd-input-field-error-message');
  }

  async openUsers(dashboardPage) {
    await dashboardPage.openMenu('Admin');
    await this.addButton.waitFor({ state: 'visible' });
  }

  async openAddUser(dashboardPage) {
    await this.openUsers(dashboardPage);
    await this.addButton.click();
    await this.field('Username').locator('input').waitFor({ state: 'visible' });
  }

  async selectOption(label, optionName) {
    await this.field(label).locator('.oxd-select-text').click();
    await this.page.getByRole('option', { name: optionName, exact: true }).click();
  }

  async selectEmployee(name) {
    await this.field('Employee Name').locator('input').fill(name);
    await this.page
      .locator('.oxd-autocomplete-dropdown .oxd-autocomplete-option')
      .filter({ hasNotText: /Searching|No Records/ })
      .first()
      .click();
  }

  async fillUsername(username) {
    await this.field('Username').locator('input').fill(username);
  }

  async fillPassword(password, confirm = password) {
    await this.passwordInput.fill(password);
    await this.confirmPasswordInput.fill(confirm);
  }

  async addUser({ role, employeeName, status, username, password }) {
    await this.selectOption('User Role', role);
    await this.selectEmployee(employeeName);
    await this.selectOption('Status', status);
    await this.fillUsername(username);
    await this.fillPassword(password);
    await this.saveButton.click();
  }

  async searchByUsername(username) {
    // Wait for the initial list to finish loading, otherwise the search can be overwritten by it.
    await this.resultRows.first().waitFor({ state: 'visible' });
    await this.field('Username').locator('input').fill(username);
    await this.searchButton.click();
  }
}

module.exports = AdminPage;
