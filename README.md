# Benepay Automation

Playwright end-to-end tests for the Benepay payouts application. Tests use the
environment and test accounts configured locally; they are not intended for
production.

## Prerequisites

- Git
- Node.js 20 LTS and npm
- Access to an approved DEV or UAT environment
- Admin and approver test accounts with the required application permissions
- The accounts' TOTP MFA secrets, supplied through your approved secret-sharing
  process

## Get the project

To use the automation changes on the `automation_dev_2.2` branch:

```powershell
git clone --branch automation_dev_2.2 https://github.com/viturv/Benepay-Automation.git
Set-Location Benepay-Automation
npm ci
npx playwright install chrome
```

## Configure the environment

Create a local `.env` file from the safe template:

```powershell
Copy-Item .env.example .env
```

Fill in the URLs and credentials using values provided through your team's
approved secret manager. Do not copy another person's `.env` or authentication
files, and do not commit either.

| Variable | Purpose |
|---|---|
| `ENVIRONMENT` | `DEV` or `UAT`; defaults to `UAT` if omitted. |
| `DEV_URL`, `UAT_URL` | Frontend URL for each environment. |
| `DEV_ADMIN_USERNAME`, `DEV_ADMIN_PASSWORD` | DEV admin test account. |
| `UAT_ADMIN_USERNAME`, `UAT_ADMIN_PASSWORD` | UAT admin test account. |
| `DEV_APPROVER_USERNAME`, `DEV_APPROVER_PASSWORD` | DEV approver test account. |
| `UAT_APPROVER_USERNAME`, `UAT_APPROVER_PASSWORD` | UAT approver test account. |
| `ADMIN_MFA_SECRET`, `APPROVER_MFA_SECRET` | TOTP secrets for the admin and approver accounts. |
| `DEV_APPROVER2_USERNAME`, `DEV_APPROVER2_PASSWORD` | Optional second DEV approver, if a test requires it. |
| `UAT_APPROVER2_USERNAME`, `UAT_APPROVER2_PASSWORD` | Optional second UAT approver, if a test requires it. |
| `CLIENT_NAME`, `SUPPLIER_NAME` | Optional preferred data values; tests may fall back to available records. |

Use test accounts that have the permissions required by the tests. A valid
login alone does not grant access to every page or action.

## Create local login sessions

The test fixtures read local session snapshots from `.auth`. Create or refresh
them by running the login test after configuring `.env`:

```powershell
npx playwright test tests/LoginPage/SuccessFullLogin.spec.ts --project=chrome-persistent
```

This signs in as the configured admin and approver and writes their session
snapshots locally. For DEV, the files are `.auth/dev-admin-auth.json` and
`.auth/dev-approver-auth.json`; UAT uses `.auth/admin-auth.json` and
`.auth/approver-auth.json`. These files are ignored by Git and must not be
shared. Refresh them when a session expires or MFA is reset.

## Run tests

List discovered tests without running them:

```powershell
npx playwright test --project=chrome-persistent --list
```

Run the configured suite (one worker):

```powershell
npx playwright test --project=chrome-persistent --workers=1
```

Run one file:

```powershell
npx playwright test tests/PaymentsPage/BulkPayments/International/InternationalFileFormats.spec.ts --project=chrome-persistent
```

Run with a visible browser:

```powershell
npx playwright test --project=chrome-persistent --workers=1 --headed
```

## Reports

Playwright writes its HTML report under `playwright-report` and test results
under `test-results`. The configured Excel reporter also creates
`test-results/Playwright-Test-Report.xlsx` and attempts to copy it to the
current user's Desktop.

Open the HTML report with:

```powershell
npx playwright show-report
```

## Suite scope and troubleshooting

- The Smoke Flow test has been removed. Integration Logs and database-dump
  specs are excluded from normal test discovery by the current Playwright
  configuration.
- Some tests create test records. Run them only against an approved test
  environment and account.
- If tests stop at the sign-in page, refresh the local session snapshots using
  the login command above. If a page or action is missing after login, verify
  that the selected account has the required permission.
- Bulk upload currently supports International CSV and International XLSX.
