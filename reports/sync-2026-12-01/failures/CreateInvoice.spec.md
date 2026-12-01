# Failure: CreateInvoice.spec.ts

- **Spec path**: `tests/InvoicesPage/CreateInvoice/CreateInvoice.spec.ts`
- **Test title**: `CreatingInvoice`
- **Error message**: `Test timeout of 30000ms exceeded. Error: locator.waitFor: waiting for getByRole('button', { name: 'Refresh' }) to be visible`
- **Failing step**: Waiting for `Refresh` button after clicking `Submit`
- **Related app commit**: `e96e73e5` (FE GL code suggestions on currency change), `94c9e6fe` (BE UIP-428)
- **Classification**: Environment / test-data issue (`HealthEquip Solutions Ltd` had `"No supplier accounts available"` on UAT, preventing submission)
- **Attachments**: `failures/InvoicesPage-CreateInvoice-CreateInvoice-CreatingInvoice-chrome-persistent/error-context.md`
