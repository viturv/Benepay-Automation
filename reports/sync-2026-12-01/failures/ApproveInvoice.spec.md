# Failure: ApproveInvoice.spec.ts

- **Spec path**: `tests/ApprovalsPage/ApproveInvoice.spec.ts`
- **Test title**: `approve invoice`
- **Error message**: `Test timeout of 30000ms exceeded. Error: expect(locator).toBeVisible() failed — waiting for getByRole('tab', { name: /^Approved$/i })`
- **Failing step**: `expectApprovedTab(page)` after clicking `Approve` and `Confirm Approval`
- **Related app commit**: `104da3ce` (FE UIP-388 — `BudgetHolderApprovals.tsx` updated to match `Approvals-new.tsx` accordion/tab layout)
- **Classification**: Pre-existing UI flow / environment mismatch (clicking `Approve` navigated to `InvoiceDetail` with `Save and Approve` instead of remaining on `/approvals` and switching to the `Approved` tab)
- **Attachments**: `failures/ApprovalsPage-ApproveInvoice-approve-invoice-chrome-persistent/error-context.md`
