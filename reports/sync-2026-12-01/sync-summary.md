# Playwright Sync Summary — 2026-12-01

## 1. Commits Analysed
- **benepay-payouts-ui** (`develop_dev_2.2`): `234901a40d9cace15c424c2f179267cdf9f65e45..79f17afb5a1e0e3f3a23fce83fe1b28c56f95a50` (last 10 commits)
- **payout-service** (`develop_dev_2.2`): `b06101715dc46dbfa1e14eeafcbce700a5c846c2..11c0a0b5e331dca7c79e892c1a847b79f0174a9b` (last 10 commits)

## 2. Changes Found
| # | Change | Commits | Coverage |
|---|--------|---------|----------|
| 1 | Duplicate payment detection & `DuplicatePaymentWarningDialog` in `CreateSinglePayment.tsx` (`POST /v1/dashboard/single-payments/check-duplicates`, `overrideDuplicates`) | FE `7a7b5b82`, `79f17afb`; BE `5b8be9a4`, `8cb45cd8` | **Not covered** (no single payment specs exist) |
| 2 | Duplicate payment check & `DuplicatePaymentWarningDialog` in `BulkPayments.tsx` (`GET /v1/bulk-payment/{id}/duplicate-check`, `overrideDuplicates`) | FE `7a7b5b82`, `79f17afb`; BE `5b8be9a4` | **Covered** (`IsoBulkFile.spec.ts`, `IsoSubmitFromDraft.spec.ts` proceed flow) / **Not covered** (dedicated warning dialog assertion) |
| 3 | `BudgetHolderApprovals.tsx` collapsible `Invoices` accordion card, updated Approve (`"Approve Item"`, `"Confirm Approval"`) & Reject (`"Reject Item"`, `"Rejecting the invoice(s) will return them to Draft."`) dialogs | FE `104da3ce` | **Not covered** (only `/approvals` tested, not `/bh-approvals`) |
| 4 | `InvoiceDetail.tsx` Budget Holder in-place edit mode (`PEND_BHAPP`, corrected from `PEND_BH_APP`) and deferred posting | FE `104da3ce`, `e60bd150`; BE `0f923e7f`, `21383abb` | **Not covered** |
| 5 | GL code auto-fill re-fetch (`POST /v1/suppliers/gl-code-suggestions`) on currency change in `InvoiceManualForm.tsx`, `InvoiceUploadForm.tsx`, `InvoiceDetail.tsx` | FE `e96e73e5` | **Covered** (area touched by `CreateInvoice.spec.ts`, `UploadInvoice.spec.ts`) / **Not covered** (currency-change re-fetch) |
| 6 | Line item description `<OverflowTooltip>` in read-only `InvoiceDetail.tsx` | FE `e8c6a72d` | **Not covered** (minor UI tooltip) |
| 7 | UK territory underscore (`_`) compliance validation for GBP invoices/payments when supplier/beneficiary bank country is `GB`/`GG`/`JE`/`IM` | BE `94c9e6fe` | **Not covered** |

## 3. Existing Tests Updated
- `tests/utils/approvalActions.ts`: Updated `approvePendingInvoice` and `approvePendingBulkPayment` section title regexes to match both `Invoice (N)` and the new accordion heading `Invoice`.
- `tests/ApprovalsPage/ApproveInvoice.spec.ts`: Updated `getApprovalSection` regex to `/^Invoice(?:\s*\(\d+\))?$/i` and refresh button locator to `/^Refresh( Invoice)?$/i`.
- `tests/InvoicesPage/CreateInvoice/CreateInvoice.spec.ts`: Updated `Invoice Type*`, `Name*`, line item `Description...`, `Select type`, and `.first()` `Submit` locators to match current UI; removed `waitForTimeout(5000)`.
- `tests/PaymentsPage/BulkPayments/International/IsoBulkFile.spec.ts`: Updated route from `/bulk-payments` to `/payments` + `Bulk Payments` tab, updated `Select file format...` combobox locator, and added handling for `DuplicatePaymentWarningDialog` (`Proceed Anyway`).
- `tests/PaymentsPage/BulkPayments/International/IsoSubmitFromDraft.spec.ts`: Updated route from `/bulk-payments` to `/payments` + `Bulk Payments` tab, and added handling for `DuplicatePaymentWarningDialog` (`Proceed Anyway`).

## 4. New Tests Added
- None committed: 4 new specs were authored and executed (`BudgetHolderApprovals.spec.ts`, `GbUnderscoreValidation.spec.ts`, `GlCodeOnCurrencyChange.spec.ts`, `SinglePaymentDuplicateWarning.spec.ts`), and all 4 were removed before commit because they failed on the target UAT environment due to missing privileges, missing supplier bank account test data, or `develop_dev_2.2` features not yet deployed on UAT.

## 5. Test Run Result Per Spec (Final Run)
| Spec | Result | Notes |
|------|--------|-------|
| `tests/ApprovalsPage/ApproveInvoice.spec.ts` | Failed | Timed out waiting for `Approved` tab (`InvoiceDetail` opened on click) |
| `tests/InvoicesPage/CreateInvoice/CreateInvoice.spec.ts` | Failed | Timed out waiting for `Refresh` (`HealthEquip Solutions Ltd` had no supplier bank accounts on UAT) |
| `tests/InvoicesPage/CreateInvoice/GbUnderscoreValidation.spec.ts` *(removed)* | Failed | Timed out waiting for `POST /invoices` (supplier had no bank account on UAT) |
| `tests/InvoicesPage/CreateInvoice/GlCodeOnCurrencyChange.spec.ts` *(removed)* | Failed | First 6 suppliers on UAT had `"No supplier accounts available"` |
| `tests/PaymentsPage/BulkPayments/International/IsoBulkFile.spec.ts` | Failed | `International ISO 20022 (XML)` not available for `GreenLife Hospitals` on UAT |
| `tests/PaymentsPage/BulkPayments/International/IsoSubmitFromDraft.spec.ts` | Failed | `All Types` filter combobox not found on UAT Bulk Payments tab |
| `tests/PaymentsPage/SinglePayments/SinglePaymentDuplicateWarning.spec.ts` *(removed)* | Failed | `Create Quick Payment` button not visible for UAT test user |

## 6. Needs App Change / Possible App Bugs / Environment Blockers
1. **Budget Holder Approvals (`/bh-approvals`)**: Returns 404 for both `approverFixture` and `adminFixture` users on UAT (`NAV_BH_APPROVALS` privilege missing or `develop_dev_2.2` not deployed to UAT). `BudgetHolderApprovals.spec.ts` removed.
2. **Single Payment Duplicate Warning (`CreateSinglePayment.tsx`)**: `Create Quick Payment` button is not visible on `/payments` for the UAT admin user (missing `WRITE_PAYMENT` / `CREATE_SINGLE_PAYMENT` privilege or not deployed to UAT). `SinglePaymentDuplicateWarning.spec.ts` removed.
3. **GL Code on Currency Change & GB Underscore Validation**: First 6 suppliers under `GreenLife Hospitals` on UAT have `"No supplier accounts available"`, blocking both GL suggestion lookup and invoice submission. `GlCodeOnCurrencyChange.spec.ts` and `GbUnderscoreValidation.spec.ts` removed.
4. **ISO Bulk File Upload & Draft Submit**: `GreenLife Hospitals` on UAT only exposes CSV and XLSX formats (not ISO 20022 XML), and `All Types` combobox is not rendered on the Bulk Payments tab.
5. **Approve Invoice**: Clicking `Approve` on `/approvals` navigates to `InvoiceDetail` (`Save and Approve`) instead of remaining on `/approvals` and switching to the `Approved` tab.

## 7. Report Folder Path and Branch Name
- **Report folder**: `reports/sync-2026-12-01/`
- **Branch**: `sync/2026-12-01`
