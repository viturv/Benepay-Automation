# Failure: SinglePaymentDuplicateWarning.spec.ts

- **Spec path**: `tests/PaymentsPage/SinglePayments/SinglePaymentDuplicateWarning.spec.ts` *(removed before commit per rule)*
- **Test title**: `shows duplicate payment warning dialog and allows proceeding anyway on single payment submit`
- **Error message**: `Test timeout of 90000ms exceeded. Error: locator.click: waiting for getByRole('button', { name: /Create Quick Payment/i })`
- **Failing step**: Clicking `Create Quick Payment` on `/payments`
- **Related app commit**: `7a7b5b82`, `79f17afb` (FE uip-318), `5b8be9a4`, `8cb45cd8` (BE uip-318)
- **Classification**: Environment / privilege issue (`Create Quick Payment` button is not rendered for the UAT test user, and `develop_dev_2.2` duplicate check may not be deployed to UAT)
- **Attachments**: `failures/PaymentsPage-SinglePayment-fd539-ay-on-single-payment-submit-chrome-persistent/error-context.md`
