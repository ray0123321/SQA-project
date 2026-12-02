# OrangeHRM – SQA Term Project (Manual + Playwright Automation)

**Course project:** Software Quality Assurance – Testing Project (2 phases)
**Website under test:** https://opensource-demo.orangehrmlive.com/ (login: `Admin` / `admin123`)
**Submission deadline:** 02-12-2026

## Group members
| Name | Student ID |
|---|---|
| Sidra Jahangir | F23BSCS015 |
| Rayha Azim | F23BSCS005 |
| Fatima Hassan | F23BSCS035 |

## Module split
| Member | Module | Test cases |
|---|---|---|
| Member 1 | Login & Dashboard | TC_01 – TC_09 |
| Member 2 | PIM (Employee Management) | TC_10 – TC_17 |
| Member 3 (Fatima Hassan) | Admin & Recruitment | TC_18 – TC_25 |

## Tool used
**Playwright** (`@playwright/test`, JavaScript, Chromium) with the **Page Object Model**.

## Prerequisites
- Node.js 18 or newer
- Internet access to the OrangeHRM demo site
- Python 3 + `openpyxl` (only for the Excel updater: `pip install openpyxl`)

## Setup
```bash
npm install
npx playwright install chromium
```

## How to run
```bash
npm test                  # all 25 tests
npm run test:member1      # Login, Dashboard, Logout (9 tests)
npm run test:pim          # PIM (8 tests)
npm run test:member3      # Admin + Recruitment (8 tests)
npm run test:admin        # only Admin tests
npm run test:recruitment  # only Recruitment tests
npm run test:headed       # watch the browser
npm run report            # open the HTML report
```
Credentials default to `Admin / admin123`; override with `OHRM_USER`, `OHRM_PASS`, `BASE_URL`.

## Updating the Excel file after execution
```bash
python utils/update_excel.py OrangeHRM_SQA_Test_Cases_All_25.xlsx reports/results.json
```
(or `npm run excel`). Fills Actual Result, Status and Remarks from `reports/results.json` for rows that are still empty; add `--force` to overwrite all matched rows. Review the Remarks by hand afterwards.

## Excel files
`OrangeHRM_SQA_Test_Cases_All_25.xlsx` is the single submission file: all 25 test cases (10 Positive, 10 Negative, 5 BVA) with Actual Result, Status and Remarks.

## Folder structure
| Folder / file | Purpose |
|---|---|
| `tests/` | Test scripts: `login`, `dashboard`, `logout`, `pim`, `admin`, `recruitment` (`*.spec.js`) |
| `pages/` | Page Objects (locators + actions): `LoginPage`, `DashboardPage`, `PIMPage`, `AdminPage`, `RecruitmentPage` |
| `fixtures/` | `baseFixtures.js` – page-object fixtures (`loginPage`, `dashboardPage`, `pimPage`, `adminPage`, `recruitmentPage`) and auto-login `loggedInPage` |
| `test-data/` | JSON test data: `loginData.json`, `pimData.json`, `adminData.json`, `recruitmentData.json` |
| `utils/` | `helpers.js` (reusable functions), `update_excel.py` (fills the Excel from the report) |
| `config/` | `env.js` – URL, credentials, timeouts |
| `reports/` | `results.json` (execution results of the final run) and `html-report/` (regenerated with `npm test`) |
| `playwright.config.js` | Playwright settings (reporters, retries, screenshots/traces on failure, Chromium) |

## Test case mapping
| Test case | Type | Script |
|---|---|---|
| TC_01, TC_05, TC_06, TC_07, TC_08, TC_09 | Login (Positive / Negative / BVA) | `tests/login.spec.js` |
| TC_02, TC_03 | Dashboard | `tests/dashboard.spec.js` |
| TC_04 | Logout | `tests/logout.spec.js` |
| TC_10 – TC_17 | PIM (Add Employee: valid, no middle name, with login, blank First/Last Name, duplicate ID, First Name 30 and 31 characters) | `tests/pim.spec.js` |
| TC_18 Add user, TC_19 Search user, TC_21 Empty form, TC_22 Duplicate username, TC_24 Password length (BVA) | Admin | `tests/admin.spec.js` |
| TC_20 Add candidate, TC_23 Invalid email, TC_25 First Name length (BVA) | Recruitment | `tests/recruitment.spec.js` |

## Notes
- The public demo site is shared and can be slow or reset; the config uses 1 retry and unique names (timestamp suffix) for created records.
- TC_18 first creates an employee through PIM, then creates a user for that employee.
- `TempTest@2026` is a disposable test password; do not replace it with a personal password.

## Execution result (02-12-2026)
All 25 tests were run in Chromium: 25 passed, 0 failed (total 2.2 minutes). See `reports/results.json`, `reports/html-report/` and the Excel file.
