# Failure: IsoSubmitFromDraft.spec.ts

- **Spec path**: `tests/PaymentsPage/BulkPayments/International/IsoSubmitFromDraft.spec.ts`
- **Test title**: `Submit Bulk File From Draft`
- **Error message**: `Test timeout of 90000ms exceeded. Error: locator.click: waiting for getByRole('combobox').filter({ hasText: 'All Types' })`
- **Failing step**: Selecting `'All Types'` filter on Bulk Payments tab
- **Related app commit**: `7a7b5b82` (FE uip-318: `BulkPayments.tsx`)
- **Classification**: Environment / UI mismatch (`All Types` combobox not present on Bulk Payments tab on UAT)
- **Attachments**: `failures/PaymentsPage-BulkPayments--67013-Submit-Bulk-File-From-Draft-chrome-persistent/error-context.md`
