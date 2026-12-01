# Failure: IsoBulkFile.spec.ts

- **Spec path**: `tests/PaymentsPage/BulkPayments/International/IsoBulkFile.spec.ts`
- **Test title**: `upload bulk payment file`
- **Error message**: `Test timeout of 90000ms exceeded. Error: locator.click: waiting for getByText('International ISO 20022 (XML)')`
- **Failing step**: Selecting `'International ISO 20022 (XML)'` in `Select File Format *`
- **Related app commit**: `7a7b5b82`, `79f17afb` (FE uip-318), `5b8be9a4` (BE uip-318)
- **Classification**: Environment / client-config issue (`GreenLife Hospitals` on UAT only lists `International CSV (CSV)` and `International XLSX (XlSX)` under `Select File Format *`)
- **Attachments**: `failures/PaymentsPage-BulkPayments--42bfb-le-upload-bulk-payment-file-chrome-persistent/error-context.md`
