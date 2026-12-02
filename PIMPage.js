/** Page Object for OrangeHRM PIM > Add Employee. */
class PIMPage {
  constructor(page) {
    this.page = page;

    // Employee details
    this.firstNameInput = page.locator('input[name="firstName"]');
    this.middleNameInput = page.locator('input[name="middleName"]');
    this.lastNameInput = page.locator('input[name="lastName"]');

    // These fields do not expose stable name attributes in the inspected HTML.
    // Scope each input to the visible label's input group to avoid matching another field.
    this.employeeIdInput = page
      .locator('.oxd-input-group')
      .filter({ has: page.getByText('Employee Id', { exact: true }) })
      .locator('input');

    this.usernameInput = page
      .locator('.oxd-input-group')
      .filter({ has: page.getByText('Username', { exact: true }) })
      .locator('input');

    this.passwordInputs = page.locator('input[type="password"]');
    this.passwordInput = this.passwordInputs.nth(0);
    this.confirmPasswordInput = this.passwordInputs.nth(1);

    // Add Employee form controls
    this.createLoginDetailsSwitch = page.locator('.oxd-switch-input');
    this.enabledOption = page.getByText('Enabled', { exact: true });
    this.disabledOption = page.getByText('Disabled', { exact: true });
    this.saveButton = page.getByRole('button', { name: 'Save', exact: true });
    this.requiredMessages = page.locator('.oxd-input-field-error-message');
  }

  /** Error message shown under one of the name inputs (firstName / middleName / lastName). */
  nameError(inputName) {
    return this.page
      .locator('.oxd-input-group')
      .filter({ has: this.page.locator(`input[name="${inputName}"]`) })
      .locator('.oxd-input-field-error-message');
  }

  async openAddEmployee(dashboardPage) {
    await dashboardPage.openMenu('PIM');
    await this.page.getByText('Add Employee', { exact: true }).last().click();
    await this.firstNameInput.waitFor({ state: 'visible' });
  }

  async fillEmployee({ firstName, middleName = '', lastName, employeeId }) {
    if (firstName !== undefined) await this.firstNameInput.fill(firstName);
    if (middleName !== undefined) await this.middleNameInput.fill(middleName);
    if (lastName !== undefined) await this.lastNameInput.fill(lastName);
    if (employeeId !== undefined) await this.employeeIdInput.fill(employeeId);
  }

  async save() {
    await this.saveButton.click();
  }

  async enableLoginDetails() {
    await this.createLoginDetailsSwitch.click();
    await this.usernameInput.waitFor({ state: 'visible' });
  }

  async fillLoginDetails({ username, password, status = 'Enabled' }) {
    await this.usernameInput.fill(username);
    if (status === 'Enabled') await this.enabledOption.click();
    if (status === 'Disabled') await this.disabledOption.click();
    await this.passwordInput.fill(password);
    await this.confirmPasswordInput.fill(password);
  }
}

module.exports = PIMPage;
