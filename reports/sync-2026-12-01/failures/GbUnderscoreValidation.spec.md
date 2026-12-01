# Failure: GbUnderscoreValidation.spec.ts

- **Spec path**: `tests/InvoicesPage/CreateInvoice/GbUnderscoreValidation.spec.ts` *(removed before commit per rule)*
- **Test title**: `rejects underscore in GBP invoice number for GB supplier bank account`
- **Error message**: `Test timeout of 30000ms exceeded. Error: page.waitForResponse: Test timeout of 30000ms exceeded.`
- **Failing step**: Waiting for `POST /invoices` response after clicking `Submit`
- **Related app commit**: `94c9e6fe` (BE UIP-428: UK territory underscore compliance validation)
- **Classification**: Environment / test-data issue (`SUPPLIER` had `"No supplier accounts available"` on UAT, blocking form submission client-side; `develop_dev_2.2` BE validation may also not be deployed to UAT)
- **Attachments**: `failures/InvoicesPage-CreateInvoice-3c79a-or-GB-supplier-bank-account-chrome-persistent/error-context.md`
