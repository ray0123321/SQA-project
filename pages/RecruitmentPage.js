/** Page Object for OrangeHRM Recruitment > Candidates > Add Candidate. */
class RecruitmentPage {
  constructor(page) {
    this.page = page;
    this.addButton = page.getByRole('button', { name: 'Add' });
    this.saveButton = page.getByRole('button', { name: 'Save', exact: true });
    this.firstNameInput = page.locator('input[name="firstName"]');
    this.middleNameInput = page.locator('input[name="middleName"]');
    this.lastNameInput = page.locator('input[name="lastName"]');
    this.emailInput = page
      .locator('.oxd-input-group')
      .filter({ has: page.getByText('Email', { exact: true }) })
      .locator('input');
  }

  /** Error message shown under one of the three name inputs. */
  nameError(inputName) {
    return this.page
      .locator('.oxd-input-group')
      .filter({ has: this.page.locator(`input[name="${inputName}"]`) })
      .locator('.oxd-input-field-error-message');
  }

  get emailError() {
    return this.page
      .locator('.oxd-input-group')
      .filter({ has: this.page.getByText('Email', { exact: true }) })
      .locator('.oxd-input-field-error-message');
  }

  async openAddCandidate(dashboardPage) {
    await dashboardPage.openMenu('Recruitment');
    await this.addButton.click();
    await this.firstNameInput.waitFor({ state: 'visible' });
  }

  async fillCandidate({ firstName, middleName, lastName, email }) {
    if (firstName !== undefined) await this.firstNameInput.fill(firstName);
    if (middleName !== undefined) await this.middleNameInput.fill(middleName);
    if (lastName !== undefined) await this.lastNameInput.fill(lastName);
    if (email !== undefined) await this.emailInput.fill(email);
  }

  async save() {
    await this.saveButton.click();
  }
}

module.exports = RecruitmentPage;
