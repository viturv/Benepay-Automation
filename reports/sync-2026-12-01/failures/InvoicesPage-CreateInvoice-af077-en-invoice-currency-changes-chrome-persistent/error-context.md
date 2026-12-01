# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: InvoicesPage\CreateInvoice\GlCodeOnCurrencyChange.spec.ts >> re-fetches GL code suggestions when invoice currency changes
- Location: tests\InvoicesPage\CreateInvoice\GlCodeOnCurrencyChange.spec.ts:4:1

# Error details

```
Error: Expected at least one supplier with a bank account

expect(received).toBeTruthy()

Received: false
```

# Page snapshot

```yaml
- generic:
  - generic:
    - generic:
      - generic:
        - generic:
          - generic:
            - generic:
              - generic:
                - generic:
                  - generic:
                    - img
                  - generic:
                    - generic: EPIC
              - generic:
                - generic:
                  - generic:
                    - list:
                      - listitem:
                        - link:
                          - /url: /insights
                          - img
                          - generic: AI Dashboard
                      - listitem:
                        - link:
                          - /url: /client-debtors
                          - img
                          - generic: Clients
                      - listitem:
                        - link:
                          - /url: /suppliers
                          - img
                          - generic: Suppliers
                      - listitem:
                        - link:
                          - /url: /recipients
                          - img
                          - generic: Recipients
                      - listitem:
                        - link:
                          - /url: /invoices
                          - img
                          - generic: Invoices
                      - listitem:
                        - link:
                          - /url: /payments
                          - img
                          - generic: Payments
                      - listitem:
                        - link:
                          - /url: /approvals
                          - img
                          - generic: Approvals
                      - listitem:
                        - link:
                          - /url: /reports
                          - img
                          - generic: Analytics & Reports
                      - listitem:
                        - button:
                          - img
                          - generic: Integration Logs
                          - img
                      - listitem:
                        - link:
                          - /url: /user-profile
                          - img
                          - generic: Profile
                - generic:
                  - generic:
                    - list:
                      - listitem:
                        - link:
                          - /url: /settings
                          - img
                          - generic: Settings
              - generic:
                - list:
                  - listitem:
                    - generic:
                      - img
                      - generic: Logout
                - generic:
                  - generic: AA
                  - generic:
                    - generic: Automation Admin
                    - generic: Client Administration
        - generic:
          - banner:
            - generic:
              - button:
                - img
                - generic: Toggle Sidebar
            - generic:
              - generic: AA
              - generic: Automation Admin
              - img
          - main:
            - generic:
              - generic:
                - generic:
                  - button:
                    - img
                    - text: Back to Invoices
                  - generic:
                    - heading [level=1]: Create New Invoice
                    - generic: Draft
                - generic:
                  - button:
                    - img
                    - text: Save as Draft
                  - button:
                    - img
                    - text: Submit
              - generic:
                - generic:
                  - generic:
                    - generic:
                      - heading [level=3]: Invoice Information
                    - generic:
                      - generic:
                        - generic:
                          - generic: Supplier Invoice Number*
                          - textbox:
                            - /placeholder: Enter supplier invoice number
                        - generic:
                          - text: Status
                          - generic:
                            - generic: New
                      - generic:
                        - generic:
                          - generic: Invoice Type*
                          - combobox:
                            - generic: Select Invoice Type
                            - generic:
                              - img
                      - generic:
                        - generic:
                          - generic: Client Name*
                          - combobox:
                            - generic: Select Client
                            - generic:
                              - img
                        - generic:
                          - generic: Currency*
                          - combobox:
                            - generic: GBP - Pound Sterling
                            - img
                      - generic:
                        - generic:
                          - generic: Invoice Date ( DD/ MM/ YYYY )*
                          - button:
                            - img
                            - text: 01/12/2026
                        - generic:
                          - generic: Payment Due Date ( DD/ MM/ YYYY )*
                          - button:
                            - img
                            - text: 31/12/2026
                  - generic:
                    - generic:
                      - heading [level=3]: Supplier Details
                    - generic:
                      - generic:
                        - generic:
                          - generic: Name*
                          - combobox:
                            - generic: Select Supplier
                            - generic:
                              - img
                        - generic:
                          - generic: Supplier Account*
                          - generic:
                            - combobox:
                              - img
                      - generic:
                        - generic:
                          - text: Address
                          - textbox:
                            - /placeholder: Supplier address will be auto-populated when supplier is selected
                        - generic:
                          - text: Supplier VAT No.
                          - generic: VAT number will be auto-populated
                - generic:
                  - generic:
                    - heading [level=3]: Accounting Information
                  - generic:
                    - generic:
                      - generic:
                        - generic:
                          - checkbox
                          - generic: Apply same GL code for all line items
                        - generic:
                          - generic:
                            - combobox:
                              - generic: Select GL code
                              - generic:
                                - img
                      - generic:
                        - generic:
                          - checkbox
                          - generic: Apply same Tax Type for all line items
                        - generic:
                          - generic:
                            - combobox:
                              - generic: Select supplier first
                              - generic:
                                - img
                - generic:
                  - generic:
                    - generic:
                      - heading [level=3]: Line Items
                      - generic:
                        - button [disabled]:
                          - img
                          - generic: Scroll Left
                          - generic: A
                        - button:
                          - generic: D
                          - generic: Scroll Right
                          - img
                    - button:
                      - img
                      - text: Add Line Item
                  - generic:
                    - generic:
                      - table:
                        - rowgroup:
                          - row:
                            - columnheader: "#"
                            - columnheader: Description*
                            - columnheader: Qty*
                            - columnheader: Unit Price*
                            - columnheader: GL Code*
                            - columnheader: Tax Type*
                            - columnheader: Tax Name
                            - columnheader: Tax %
                            - columnheader: Tax Amt
                            - columnheader: Total
                            - columnheader
                        - rowgroup:
                          - row:
                            - cell: "1"
                            - cell:
                              - textbox:
                                - /placeholder: Description...
                            - cell:
                              - textbox: "1"
                            - cell:
                              - textbox: "0.00"
                            - cell:
                              - generic:
                                - combobox:
                                  - generic: None
                                  - generic:
                                    - img
                            - cell:
                              - generic:
                                - combobox:
                                  - generic: Select supplier first
                                  - generic:
                                    - img
                            - cell:
                              - generic:
                                - generic: —
                            - cell:
                              - textbox: "0"
                            - cell:
                              - textbox: "0.00"
                            - cell: £0.00
                            - cell:
                              - button:
                                - img
                - generic:
                  - generic:
                    - generic:
                      - generic:
                        - heading [level=3]: Attachments
                        - generic:
                          - button:
                            - img
                            - text: Add Attachment
                      - generic:
                        - paragraph: No attachments yet. Click "Add Attachment" to upload files.
                  - generic:
                    - generic:
                      - generic:
                        - heading [level=3]: Financial Summary
                      - generic:
                        - generic:
                          - generic:
                            - generic: Subtotal
                            - generic: £0.00
                          - generic:
                            - generic:
                              - generic: Discount
                              - group:
                                - button: Percentage
                                - button: Amount
                              - generic:
                                - textbox: "0"
                                - generic: "%"
                            - generic: "-£0.00"
                          - generic:
                            - generic:
                              - generic: Tax
                              - group:
                                - button: Percentage
                                - button: Amount
                              - generic:
                                - textbox: "0"
                                - generic: "%"
                            - generic: +£0.00
                          - generic:
                            - generic: Sum of Taxes of line items
                            - generic: £0.00
                        - generic:
                          - generic:
                            - generic: Gross Total
                            - generic: £0.00
                          - generic:
                            - generic:
                              - generic: Advance Paid
                              - generic:
                                - generic: £
                                - textbox: "0.00"
                            - generic: "-£0.00"
                          - generic:
                            - generic:
                              - generic: Total Due
                              - generic: £0.00
                - generic:
                  - generic:
                    - button:
                      - img
                      - text: Save as Draft
                    - button:
                      - img
                      - text: Submit
            - button:
              - img
              - text: Help
    - list
  - dialog [ref=e1]:
    - generic [ref=e2]:
      - generic [ref=e4]:
        - img [ref=e5]
        - combobox [expanded] [active] [ref=e8]
      - listbox "Suggestions" [ref=e9]:
        - generic [ref=e10]: No results found.
```

# Test source

```ts
  1  | import { test, expect } from '../../utils/adminFixture.js';
  2  | import { BASE_URL } from '../../utils/config.js';
  3  | 
  4  | test('re-fetches GL code suggestions when invoice currency changes', async ({ page }) => {
  5  |   await page.goto(`${BASE_URL}/invoices`);
  6  |   await page.getByRole('button', { name: 'Create Invoice' }).click();
  7  | 
  8  |   await expect(page.getByRole('textbox', { name: 'Supplier Invoice Number' })).toBeVisible({ timeout: 30_000 });
  9  | 
  10 |   // Find a supplier that has at least one supplier bank account so GL suggestions are enabled
  11 |   const supplierCombo = page.getByText('Name*', { exact: true }).locator('..').getByRole('combobox');
  12 |   const supplierAccountCombo = page.getByText('Supplier Account*', { exact: true }).locator('..').getByRole('combobox');
  13 | 
  14 |   await supplierCombo.click();
  15 |   const supplierOptions = await page.getByRole('option').allInnerTexts();
  16 |   await page.keyboard.press('Escape');
  17 | 
  18 |   let foundAccount = false;
  19 |   for (const name of supplierOptions.slice(0, 6)) {
  20 |     await supplierCombo.click();
  21 |     await page.getByRole('option', { name, exact: true }).click();
  22 |     await supplierAccountCombo.click();
  23 |     const hasOption = await page.getByRole('option').first().isVisible({ timeout: 2_000 }).catch(() => false);
  24 |     if (hasOption) {
  25 |       await page.getByRole('option').first().click();
  26 |       foundAccount = true;
  27 |       break;
  28 |     }
  29 |     await page.keyboard.press('Escape');
  30 |   }
  31 | 
> 32 |   expect(foundAccount, 'Expected at least one supplier with a bank account').toBeTruthy();
     |                                                                              ^ Error: Expected at least one supplier with a bank account
  33 | 
  34 |   // Listen for GL code suggestions API call triggered by currency change
  35 |   const glSuggestionsPromise = page.waitForResponse(
  36 |     (res) => res.url().includes('gl-code-suggestions') && res.request().method() === 'POST',
  37 |     { timeout: 15_000 }
  38 |   );
  39 | 
  40 |   // Change Currency from GBP to EUR (or first non-GBP option)
  41 |   const currencyCombobox = page.getByText('Currency*', { exact: true }).locator('..').getByRole('combobox');
  42 |   await currencyCombobox.click();
  43 |   await page.getByRole('listbox').waitFor({ state: 'visible' });
  44 | 
  45 |   const eurOption = page.getByRole('option', { name: /EUR/i }).first();
  46 |   if (await eurOption.isVisible()) {
  47 |     await eurOption.click();
  48 |   } else {
  49 |     await page.getByRole('option').filter({ hasNotText: 'GBP' }).first().click();
  50 |   }
  51 | 
  52 |   const glResponse = await glSuggestionsPromise;
  53 |   expect(glResponse.status()).toBe(200);
  54 | 
  55 |   const postData = glResponse.request().postDataJSON();
  56 |   expect(postData.invoiceCurrency).toBeTruthy();
  57 |   expect(postData.invoiceCurrency).not.toBe('GBP');
  58 | });
  59 | 
```