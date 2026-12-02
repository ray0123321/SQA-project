const { test, expect } = require('../fixtures/baseFixtures');
const { repeatChar, uniqueSuffix } = require('../utils/helpers');
const data = require('../test-data/recruitmentData.json');

test.describe('Recruitment - Candidate Management (Member 3)', () => {
  test('TC_20_Recruitment_AddCandidate - add a candidate with valid details', async ({
    loggedInPage, dashboardPage, recruitmentPage,
  }) => {
    const page = loggedInPage;
    const suffix = uniqueSuffix();
    await recruitmentPage.openAddCandidate(dashboardPage);
    await recruitmentPage.fillCandidate({
      firstName: `Zara${suffix}`,
      lastName: data.candidate.lastName,
      email: `cand${suffix}@${data.candidate.emailDomain}`,
    });
    await recruitmentPage.save();

    await expect(page).toHaveURL(/\/recruitment\/(addCandidate|viewCandidateProfile)\/\d+/, {
      timeout: 30000,
    });
  });

  test('TC_23_Recruitment_InvalidEmail - candidate with invalid email format is rejected', async ({
    loggedInPage, dashboardPage, recruitmentPage,
  }) => {
    const page = loggedInPage;
    await recruitmentPage.openAddCandidate(dashboardPage);
    await recruitmentPage.fillCandidate({
      firstName: `Zara${uniqueSuffix()}`,
      lastName: data.candidate.lastName,
      email: data.invalidEmail,
    });
    await recruitmentPage.lastNameInput.click(); // move focus so validation runs

    await expect(recruitmentPage.emailError).toContainText(data.messages.invalidEmail);
    await recruitmentPage.save();
    await expect(page).not.toHaveURL(/\/recruitment\/addCandidate\/\d+/);
  });

  test('TC_25_Recruitment_FirstNameMaxLength - First Name boundary 30 (accepted) and 31 (rejected) characters', async ({
    loggedInPage, dashboardPage, recruitmentPage,
  }) => {
    const max = data.firstNameMaxLength;
    await recruitmentPage.openAddCandidate(dashboardPage);

    // Exactly at the maximum: no validation error.
    await recruitmentPage.firstNameInput.fill(repeatChar(max));
    await recruitmentPage.lastNameInput.click();
    await expect(recruitmentPage.firstNameInput).toHaveValue(repeatChar(max));
    await expect(recruitmentPage.nameError('firstName')).toHaveCount(0);

    // One above the maximum: the validation message must be shown (the form is not accepted).
    await recruitmentPage.firstNameInput.fill(repeatChar(max + 1));
    await recruitmentPage.lastNameInput.click();
    await expect(recruitmentPage.nameError('firstName')).toContainText(data.messages.tooLong);
  });
});
