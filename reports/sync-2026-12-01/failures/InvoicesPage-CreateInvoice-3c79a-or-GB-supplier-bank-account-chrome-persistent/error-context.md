# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: InvoicesPage\CreateInvoice\GbUnderscoreValidation.spec.ts >> rejects underscore in GBP invoice number for GB supplier bank account
- Location: tests\InvoicesPage\CreateInvoice\GbUnderscoreValidation.spec.ts:4:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.waitForResponse: Test timeout of 30000ms exceeded.
```

# Page snapshot

```yaml
- generic [ref=e2]:
  - generic [ref=e4]:
    - generic [ref=e8]:
      - generic [ref=e10]:
        - img "Client Logo" [ref=e12]
        - generic [ref=e14]: EPIC
      - generic [ref=e15]:
        - list [ref=e18]:
          - listitem [ref=e19]:
            - link "AI Dashboard" [ref=e20] [cursor=pointer]:
              - /url: /insights
              - img [ref=e21]
              - generic [ref=e23]: AI Dashboard
          - listitem [ref=e24]:
            - link "Clients" [ref=e25] [cursor=pointer]:
              - /url: /client-debtors
              - img [ref=e26]
              - generic [ref=e31]: Clients
          - listitem [ref=e32]:
            - link "Suppliers" [ref=e33] [cursor=pointer]:
              - /url: /suppliers
              - img [ref=e34]
              - generic [ref=e39]: Suppliers
          - listitem [ref=e40]:
            - link "Recipients" [ref=e41] [cursor=pointer]:
              - /url: /recipients
              - img [ref=e42]
              - generic [ref=e47]: Recipients
          - listitem [ref=e48]:
            - link "Invoices" [ref=e49] [cursor=pointer]:
              - /url: /invoices
              - img [ref=e50]
              - generic [ref=e53]: Invoices
          - listitem [ref=e54]:
            - link "Payments" [ref=e55] [cursor=pointer]:
              - /url: /payments
              - img [ref=e56]
              - generic [ref=e58]: Payments
          - listitem [ref=e59]:
            - link "Approvals" [ref=e60] [cursor=pointer]:
              - /url: /approvals
              - img [ref=e61]
              - generic [ref=e64]: Approvals
          - listitem [ref=e65]:
            - link "Analytics & Reports" [ref=e66] [cursor=pointer]:
              - /url: /reports
              - img [ref=e67]
              - generic [ref=e69]: Analytics & Reports
          - listitem [ref=e70]:
            - button "Integration Logs" [ref=e71] [cursor=pointer]:
              - img [ref=e72]
              - generic [ref=e75]: Integration Logs
              - img [ref=e76]
          - listitem [ref=e78]:
            - link "Profile" [ref=e79] [cursor=pointer]:
              - /url: /user-profile
              - img [ref=e80]
              - generic [ref=e83]: Profile
        - list [ref=e86]:
          - listitem [ref=e87]:
            - link "Settings" [ref=e88] [cursor=pointer]:
              - /url: /settings
              - img [ref=e89]
              - generic [ref=e92]: Settings
      - generic [ref=e93]:
        - list [ref=e94]:
          - listitem [ref=e95]:
            - generic [ref=e96] [cursor=pointer]:
              - img [ref=e97]
              - generic [ref=e100]: Logout
        - generic [ref=e102]:
          - generic [ref=e103]: AA
          - generic [ref=e104]:
            - generic [ref=e105]: Automation Admin
            - generic [ref=e106]: Client Administration
    - generic [ref=e107]:
      - banner [ref=e108]:
        - button "Toggle Sidebar" [ref=e110] [cursor=pointer]:
          - img
          - generic [ref=e111]: Toggle Sidebar
        - generic [ref=e112] [cursor=pointer]:
          - generic [ref=e113]: AA
          - generic [ref=e114]: Automation Admin
          - img [ref=e115]
      - main [ref=e117]:
        - generic [ref=e118]:
          - generic [ref=e119]:
            - generic [ref=e120]:
              - button "Back to Invoices" [ref=e121] [cursor=pointer]:
                - img [ref=e122]
                - text: Back to Invoices
              - generic [ref=e124]:
                - heading "INV_UNDERSCORE_1796108376254" [level=1] [ref=e125]
                - generic [ref=e126]: Draft
            - generic [ref=e127]:
              - button "Save as Draft" [ref=e128] [cursor=pointer]:
                - img
                - text: Save as Draft
              - button "Submit" [active] [ref=e129] [cursor=pointer]:
                - img
                - text: Submit
          - generic [ref=e130]:
            - generic [ref=e131]:
              - generic [ref=e132]:
                - heading "Invoice Information" [level=3] [ref=e134]
                - generic [ref=e135]:
                  - generic [ref=e136]:
                    - generic [ref=e137]:
                      - generic [ref=e138]: Supplier Invoice Number*
                      - textbox "Supplier Invoice Number" [ref=e139]:
                        - /placeholder: Enter supplier invoice number
                        - text: INV_UNDERSCORE_1796108376254
                    - generic [ref=e140]:
                      - text: Status
                      - generic [ref=e142]: New
                  - generic [ref=e144]:
                    - generic [ref=e145]: Invoice Type*
                    - combobox "Credit Transfers" [ref=e146] [cursor=pointer]:
                      - generic "Credit Transfers" [ref=e147]
                      - generic [ref=e148]:
                        - button [ref=e149]:
                          - img
                        - img
                  - generic [ref=e150]:
                    - generic [ref=e151]:
                      - generic [ref=e152]: Client Name*
                      - combobox "GreenLife Hospitals" [ref=e153] [cursor=pointer]:
                        - generic "GreenLife Hospitals" [ref=e154]
                        - generic [ref=e155]:
                          - button [ref=e156]:
                            - img
                          - img
                    - generic [ref=e157]:
                      - generic [ref=e158]: Currency*
                      - combobox [ref=e159] [cursor=pointer]:
                        - generic [ref=e160]: GBP - Pound Sterling
                        - img
                  - generic [ref=e161]:
                    - generic [ref=e162]:
                      - generic [ref=e163]: Invoice Date ( DD/ MM/ YYYY )*
                      - button "01/12/2026" [ref=e164] [cursor=pointer]:
                        - img
                        - text: 01/12/2026
                    - generic [ref=e165]:
                      - generic [ref=e166]: Payment Due Date ( DD/ MM/ YYYY )*
                      - button "31/12/2026" [ref=e167] [cursor=pointer]:
                        - img
                        - text: 31/12/2026
              - generic [ref=e168]:
                - heading "Supplier Details" [level=3] [ref=e170]
                - generic [ref=e171]:
                  - generic [ref=e172]:
                    - generic [ref=e173]:
                      - generic [ref=e174]: Name*
                      - combobox "HealthEquip Solutions Ltd" [ref=e175] [cursor=pointer]:
                        - generic "HealthEquip Solutions Ltd" [ref=e176]
                        - generic [ref=e177]:
                          - button [ref=e178]:
                            - img
                          - img
                    - generic [ref=e179]:
                      - generic [ref=e180]: Supplier Account*
                      - combobox [ref=e182] [cursor=pointer]:
                        - img [ref=e183]
                  - generic [ref=e185]:
                    - generic [ref=e186]:
                      - text: Address
                      - textbox "Address" [ref=e187]:
                        - /placeholder: Supplier address will be auto-populated when supplier is selected
                        - text: 10 Downing Street, London, SW1A 2AA, London, United Kingdom
                      - generic [ref=e188]:
                        - paragraph [ref=e189]: Supplier Addressess
                        - generic [ref=e190]:
                          - generic [ref=e191]:
                            - paragraph [ref=e192]: Registered Address
                            - paragraph [ref=e193]: 10 Downing Street, London, SW1A 2AA, London, United Kingdom
                          - button "Copy" [ref=e194] [cursor=pointer]
                    - generic [ref=e195]:
                      - text: Supplier VAT No.
                      - generic [ref=e196]: HESL01
            - generic [ref=e197]:
              - heading "Accounting Information" [level=3] [ref=e199]
              - generic [ref=e201]:
                - generic [ref=e202]:
                  - generic [ref=e203] [cursor=pointer]:
                    - checkbox "Apply same GL code for all line items" [ref=e204]
                    - generic "Apply same GL code for all line items" [ref=e205]
                  - combobox [ref=e208] [cursor=pointer]:
                    - generic [ref=e209]: 310 - Cost of Goods Sold
                    - generic [ref=e210]:
                      - button [ref=e211]:
                        - img
                      - img
                - generic [ref=e212]:
                  - generic [ref=e213] [cursor=pointer]:
                    - checkbox "Apply same Tax Type for all line items" [ref=e214]
                    - generic "Apply same Tax Type for all line items" [ref=e215]
                  - combobox [ref=e218] [cursor=pointer]:
                    - generic [ref=e219]: Select Tax Type
                    - generic [ref=e220]:
                      - img
            - generic [ref=e221]:
              - generic [ref=e222]:
                - generic [ref=e223]:
                  - heading "Line Items" [level=3] [ref=e224]
                  - generic [ref=e225]:
                    - button "Scroll Left A" [disabled]:
                      - img
                      - generic: Scroll Left
                      - generic: A
                    - button "D Scroll Right" [ref=e226] [cursor=pointer]:
                      - generic [ref=e227]: D
                      - generic [ref=e228]: Scroll Right
                      - img
                - button "Add Line Item" [ref=e229] [cursor=pointer]:
                  - img
                  - text: Add Line Item
              - table [ref=e232]:
                - rowgroup [ref=e245]:
                  - row "# Description Qty Unit Price GL Code Tax Type Tax Name Tax % Tax Amt Total" [ref=e246]:
                    - columnheader "#" [ref=e247]
                    - columnheader "Description" [ref=e248]: Description*
                    - columnheader "Qty" [ref=e249]: Qty*
                    - columnheader "Unit Price" [ref=e250]: Unit Price*
                    - columnheader "GL Code" [ref=e251]: GL Code*
                    - columnheader "Tax Type" [ref=e252]: Tax Type*
                    - columnheader "Tax Name" [ref=e253]
                    - columnheader "Tax %" [ref=e254]
                    - columnheader "Tax Amt" [ref=e255]
                    - columnheader "Total" [ref=e256]
                    - columnheader [ref=e257]
                - rowgroup [ref=e258]:
                  - row "1 UK Underscore Validation Item 1 100.00 Zero Rated Expenses 0 0.00 £100.00" [ref=e259]:
                    - cell "1" [ref=e260]
                    - cell "UK Underscore Validation Item" [ref=e261]:
                      - textbox "Description..." [ref=e262]: UK Underscore Validation Item
                    - cell "1" [ref=e263]:
                      - textbox [ref=e264]: "1"
                    - cell "100.00" [ref=e265]:
                      - textbox [ref=e266]: "100.00"
                    - cell [ref=e267]:
                      - combobox [ref=e269] [cursor=pointer]:
                        - generic [ref=e270]: None
                        - generic [ref=e271]:
                          - img
                    - cell [ref=e272]:
                      - combobox [ref=e274] [cursor=pointer]:
                        - generic [ref=e275]: ZERORATEDINPUT
                        - generic [ref=e276]:
                          - button [ref=e277]:
                            - img
                          - img
                    - cell "Zero Rated Expenses" [ref=e278]:
                      - generic [ref=e280]: Zero Rated Expenses
                    - cell "0" [ref=e281]:
                      - textbox [ref=e282]: "0"
                    - cell "0.00" [ref=e283]:
                      - textbox [ref=e284]: "0.00"
                    - cell "£100.00" [ref=e285]
                    - cell [ref=e286]:
                      - button [ref=e287] [cursor=pointer]:
                        - img
            - generic [ref=e288]:
              - generic [ref=e290]:
                - generic [ref=e291]:
                  - heading "Attachments" [level=3] [ref=e292]
                  - button "Add Attachment" [ref=e294] [cursor=pointer]:
                    - img
                    - text: Add Attachment
                - paragraph [ref=e296]: No attachments yet. Click "Add Attachment" to upload files.
              - generic [ref=e298]:
                - heading "Financial Summary" [level=3] [ref=e300]
                - generic [ref=e301]:
                  - generic [ref=e302]:
                    - generic [ref=e303]:
                      - generic [ref=e304]: Subtotal
                      - generic [ref=e305]: £100.00
                    - generic [ref=e306]:
                      - generic [ref=e307]:
                        - generic [ref=e308]: Discount
                        - group [ref=e309]:
                          - button "Percentage" [ref=e310] [cursor=pointer]
                          - button "Amount" [ref=e311] [cursor=pointer]
                        - generic [ref=e312]:
                          - textbox [ref=e313]: "0"
                          - generic [ref=e314]: "%"
                      - generic [ref=e315]: "-£0.00"
                    - generic [ref=e316]:
                      - generic [ref=e317]:
                        - generic [ref=e318]: Tax
                        - group [ref=e319]:
                          - button "Percentage" [ref=e320] [cursor=pointer]
                          - button "Amount" [ref=e321] [cursor=pointer]
                        - generic [ref=e322]:
                          - textbox [ref=e323]: "0"
                          - generic [ref=e324]: "%"
                      - generic [ref=e325]: +£0.00
                    - generic [ref=e326]:
                      - generic [ref=e327]: Sum of Taxes of line items
                      - generic [ref=e328]: £0.00
                  - generic [ref=e329]:
                    - generic [ref=e330]:
                      - generic [ref=e331]: Gross Total
                      - generic [ref=e332]: £100.00
                    - generic [ref=e333]:
                      - generic [ref=e334]:
                        - generic [ref=e335]: Advance Paid
                        - generic [ref=e336]:
                          - generic [ref=e337]: £
                          - textbox [ref=e338]: "0.00"
                      - generic [ref=e339]: "-£0.00"
                    - generic [ref=e341]:
                      - generic [ref=e342]: Total Due
                      - generic [ref=e343]: £100.00
            - generic [ref=e345]:
              - button "Save as Draft" [ref=e346] [cursor=pointer]:
                - img
                - text: Save as Draft
              - button "Submit" [ref=e347] [cursor=pointer]:
                - img
                - text: Submit
        - button "Open support chat" [ref=e348]:
          - img [ref=e349]
          - text: Help
  - region "Notifications (F8)":
    - list
  - alert [ref=e355]:
    - generic [ref=e356]: This supplier has no bank accounts. Please add a supplier bank account before creating an invoice.
    - button "✕" [ref=e358] [cursor=pointer]
```

# Test source

```ts
  1  | import { test, expect } from '../../utils/adminFixture.js';
  2  | import { BASE_URL, CLIENT, SUPPLIER } from '../../utils/config.js';
  3  | 
  4  | test('rejects underscore in GBP invoice number for GB supplier bank account', async ({ page }) => {
  5  |   const invoiceNumber = `INV_UNDERSCORE_${Date.now()}`;
  6  | 
  7  |   await page.goto(`${BASE_URL}/invoices`);
  8  |   await page.getByRole('button', { name: 'Create Invoice' }).click();
  9  | 
  10 |   await page.getByRole('textbox', { name: 'Supplier Invoice Number' }).fill(invoiceNumber);
  11 | 
  12 |   // Select client if not already defaulted
  13 |   const clientCombobox = page.getByText('Client Name*', { exact: true }).locator('..').getByRole('combobox');
  14 |   if (!(await clientCombobox.innerText()).includes(CLIENT)) {
  15 |     await clientCombobox.click();
  16 |     await page.getByRole('option', { name: CLIENT }).click();
  17 |   }
  18 | 
  19 |   // Select GB supplier
  20 |   await page.getByText('Name*', { exact: true }).locator('..').getByRole('combobox').click();
  21 |   await page.getByRole('option', { name: SUPPLIER }).click();
  22 | 
  23 |   // Fill line item
  24 |   await page.getByPlaceholder('Description...').fill('UK Underscore Validation Item');
  25 |   await page.locator('tr').locator('input').nth(2).fill('100');
  26 |   await page.locator('input[value="1"]').fill('1');
  27 | 
  28 |   await page.getByRole('combobox').filter({ hasText: 'Select GL code' }).click();
  29 |   await page.getByRole('listbox').waitFor({ state: 'visible' });
  30 |   await page.getByRole('option', { name: '310 - Cost of Goods Sold' }).click();
  31 | 
  32 |   await page.getByRole('combobox').filter({ hasText: 'Select type' }).click();
  33 |   await page.getByRole('option', { name: 'ZERORATEDINPUT' }).click();
  34 | 
> 35 |   const submitResponsePromise = page.waitForResponse(
     |                                      ^ Error: page.waitForResponse: Test timeout of 30000ms exceeded.
  36 |     (res) => res.url().includes('/invoices') && res.request().method() === 'POST',
  37 |     { timeout: 30_000 }
  38 |   );
  39 | 
  40 |   await page.getByRole('button', { name: 'Submit' }).first().click();
  41 |   const submitResponse = await submitResponsePromise;
  42 | 
  43 |   expect(submitResponse.status()).toBe(400);
  44 |   await expect(page.getByText(/Underscore \(_\) is not allowed/i)).toBeVisible({ timeout: 15_000 });
  45 | });
  46 | 
```