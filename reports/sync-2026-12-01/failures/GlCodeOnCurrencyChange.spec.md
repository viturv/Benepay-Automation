# Failure: GlCodeOnCurrencyChange.spec.ts

- **Spec path**: `tests/InvoicesPage/CreateInvoice/GlCodeOnCurrencyChange.spec.ts` *(removed before commit per rule)*
- **Test title**: `re-fetches GL code suggestions when invoice currency changes`
- **Error message**: `Error: Expected at least one supplier with a bank account (Received: false)`
- **Failing step**: Selecting a supplier with a bank account before changing currency
- **Related app commit**: `e96e73e5` (FE: fetching GL code on currency change)
- **Classification**: Environment / test-data issue (the first 6 suppliers on UAT for `GreenLife Hospitals` all showed `"No supplier accounts available"`)
- **Attachments**: `failures/InvoicesPage-CreateInvoice-af077-en-invoice-currency-changes-chrome-persistent/error-context.md`
