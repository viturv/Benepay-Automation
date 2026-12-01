# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ApprovalsPage\ApproveInvoice.spec.ts >> approve invoice
- Location: tests\ApprovalsPage\ApproveInvoice.spec.ts:5:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('tab', { name: /^Approved$/i })
Expected: visible
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 30000ms
  - waiting for getByRole('tab', { name: /^Approved$/i })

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
            - generic [ref=e105]: Anurag Approver3
            - generic [ref=e106]: Client User
    - generic [ref=e107]:
      - banner [ref=e108]:
        - button "Toggle Sidebar" [ref=e110] [cursor=pointer]:
          - img
          - generic [ref=e111]: Toggle Sidebar
        - generic [ref=e112] [cursor=pointer]:
          - generic [ref=e113]: AA
          - generic [ref=e114]: Anurag Approver3
          - img [ref=e115]
      - main [ref=e117]:
        - generic [ref=e118]:
          - generic [ref=e119]:
            - generic [ref=e120]:
              - button "Back to Invoices" [ref=e121] [cursor=pointer]:
                - img [ref=e122]
                - text: Back to Invoices
              - heading "I159_120_1782448745" [level=1] [ref=e125]
              - generic [ref=e126]: HealthEquip Solutions Ltd
              - generic [ref=e127]: Pending Approval
              - generic "Approval Process" [ref=e128]:
                - generic [ref=e129]: "Approval:"
                - generic [ref=e130]:
                  - img [ref=e132] [cursor=pointer]
                  - generic [ref=e135]: Only one (4 Eye)
              - generic "BH Approval Process" [ref=e136]:
                - generic [ref=e137]: "BH Approval:"
                - generic [ref=e138] [cursor=pointer]:
                  - img [ref=e139]
                  - generic [ref=e142]: Not Required
            - generic [ref=e143]:
              - button "Invoice on Left" [ref=e144] [cursor=pointer]:
                - img
                - text: Invoice on Left
              - button "Download" [ref=e145] [cursor=pointer]:
                - img
                - text: Download
              - button "Save" [ref=e146] [cursor=pointer]:
                - img
                - text: Save
              - button "Save and Approve" [ref=e147] [cursor=pointer]:
                - img
                - text: Save and Approve
              - button "Reject Invoice" [ref=e148] [cursor=pointer]:
                - img
                - text: Reject Invoice
              - button "Cancel" [ref=e149] [cursor=pointer]:
                - img
                - text: Cancel
              - button "Dispute" [ref=e150] [cursor=pointer]:
                - img
                - text: Dispute
          - generic [ref=e152]:
            - generic [ref=e155]:
              - generic [ref=e157]:
                - generic [ref=e158]:
                  - generic [ref=e159]:
                    - img [ref=e160]
                    - generic [ref=e163]: Document Preview
                  - generic [ref=e164]:
                    - button "View Full Size" [ref=e165] [cursor=pointer]:
                      - img
                      - text: View Full Size
                    - button "Download" [ref=e166] [cursor=pointer]:
                      - img
                      - text: Download
                    - button "Shift to Right" [ref=e167] [cursor=pointer]:
                      - img
                      - text: Shift to Right
                - iframe [ref=e173]:
                  
              - separator [ref=e174]:
                - img [ref=e176]
              - generic [ref=e184]:
                - generic [ref=e185]:
                  - generic [ref=e186]:
                    - img [ref=e187]
                    - generic [ref=e190]: Invoice Information
                  - button "Shift to Left" [ref=e191] [cursor=pointer]:
                    - img
                    - text: Shift to Left
                - generic [ref=e193]:
                  - generic [ref=e194]:
                    - heading "Invoice Information" [level=3] [ref=e195]:
                      - button "Invoice Information" [expanded] [ref=e196] [cursor=pointer]:
                        - generic [ref=e198]: Invoice Information
                        - img [ref=e199]
                    - region "Invoice Information" [ref=e201]:
                      - generic [ref=e203]:
                        - generic [ref=e204]:
                          - text: BenePay Invoice Number
                          - paragraph [ref=e205]: I159_120_1782448745
                          - paragraph [ref=e206]: Auto-generated, not editable
                        - generic [ref=e207]:
                          - generic [ref=e208]: Supplier Invoice Number*
                          - paragraph [ref=e209]: INV-1782448726917
                        - generic [ref=e210]:
                          - generic [ref=e211]: Invoice Type*
                          - combobox "Credit Transfers" [ref=e213] [cursor=pointer]:
                            - generic "Credit Transfers" [ref=e214]
                            - generic [ref=e215]:
                              - button [ref=e216]:
                                - img
                              - img
                        - generic [ref=e217]:
                          - paragraph [ref=e218]: Status
                          - generic [ref=e219]: Pending Approval
                        - generic [ref=e220]:
                          - generic [ref=e221]: Client Name*
                          - paragraph [ref=e223]: GreenLife Hospitals
                        - generic [ref=e224]:
                          - generic [ref=e225]: Invoice Ccy and Amount*
                          - generic [ref=e226]:
                            - combobox [ref=e227] [cursor=pointer]:
                              - generic [ref=e228]: GBP - Pound Sterling
                              - img
                            - generic "Calculated from line items" [ref=e229]:
                              - generic [ref=e230]: "200.00"
                          - paragraph [ref=e231]: Calculated from line items, not editable
                        - generic [ref=e232]:
                          - generic [ref=e233]: Invoice Date*
                          - button "26/06/2026" [ref=e235] [cursor=pointer]:
                            - img
                            - text: 26/06/2026
                        - generic [ref=e236]:
                          - text: Date Received
                          - paragraph [ref=e237]: 26/06/2026 10:09:06 IST
                        - generic [ref=e238]:
                          - text: Source
                          - paragraph [ref=e239]: Screen
                        - generic [ref=e240]:
                          - generic [ref=e241]: Payment Due Date*
                          - button "03/07/2026" [ref=e243] [cursor=pointer]:
                            - img
                            - text: 03/07/2026
                  - generic [ref=e244]:
                    - heading "Supplier Details" [level=3] [ref=e245]:
                      - button "Supplier Details" [expanded] [ref=e246] [cursor=pointer]:
                        - text: Supplier Details
                        - img [ref=e247]
                    - region "Supplier Details" [ref=e249]:
                      - generic [ref=e251]:
                        - generic [ref=e252]:
                          - generic [ref=e253]: Name*
                          - paragraph [ref=e254]: HealthEquip Solutions Ltd
                        - generic [ref=e255]:
                          - text: Address
                          - textbox "Supplier address" [ref=e256]: 10 Downing Street, London, London, SW1A 2AA, GB
                          - generic [ref=e257]:
                            - paragraph [ref=e258]: "Available Addresses:"
                            - generic [ref=e259]:
                              - generic [ref=e260]:
                                - paragraph [ref=e261]: "Supplier Address on file:"
                                - button "Copy" [ref=e262] [cursor=pointer]:
                                  - img
                                  - text: Copy
                              - paragraph [ref=e263]: 10 Downing Street, London, London, SW1A 2AA, GB
                            - generic [ref=e264]:
                              - generic [ref=e265]:
                                - paragraph [ref=e266]: "Registered Address:"
                                - button "Copy" [ref=e267] [cursor=pointer]:
                                  - img
                                  - text: Copy
                              - paragraph [ref=e268]: 10 Downing Street, London, SW1A 2AA, London, United Kingdom
                        - generic [ref=e269]:
                          - text: Supplier VAT No.
                          - paragraph [ref=e270]: HESL01
                        - generic [ref=e271]:
                          - text: Phone No
                          - paragraph [ref=e272]: "-"
                        - generic [ref=e273]:
                          - generic [ref=e275]: Supplier Account*
                          - combobox [ref=e278] [cursor=pointer]:
                            - generic:
                              - generic "Select supplier account"
                            - img [ref=e279]
            - separator [ref=e281]:
              - img [ref=e283]
            - generic [ref=e293]:
              - generic [ref=e295]:
                - heading "Accounting Information" [level=3] [ref=e296]:
                  - button "Accounting Information" [expanded] [ref=e297] [cursor=pointer]:
                    - text: Accounting Information
                    - img [ref=e298]
                - region "Accounting Information" [ref=e300]:
                  - generic [ref=e302]:
                    - generic [ref=e303]:
                      - generic [ref=e304]: GL Code
                      - generic [ref=e305]:
                        - generic [ref=e307] [cursor=pointer]:
                          - checkbox "Apply same GL code for all line items" [ref=e308]
                          - generic "Apply same GL code for all line items" [ref=e309]
                        - combobox [ref=e312] [cursor=pointer]:
                          - generic [ref=e313]: 310 - Cost of Goods Sold
                          - generic [ref=e314]:
                            - button [ref=e315]:
                              - img
                            - img
                    - generic [ref=e316]:
                      - generic [ref=e317]: Tax Type
                      - generic [ref=e318]:
                        - generic [ref=e319] [cursor=pointer]:
                          - checkbox "Apply same Tax Type for all line items" [checked] [ref=e320]
                          - generic "Apply same Tax Type for all line items" [ref=e321]
                        - combobox [ref=e324] [cursor=pointer]:
                          - generic [ref=e325]: ZERORATEDINPUT
                          - generic [ref=e326]:
                            - button [ref=e327]:
                              - img
                            - img
              - generic [ref=e328]:
                - generic [ref=e329]:
                  - generic [ref=e330]:
                    - heading "Line Items" [level=3] [ref=e331]
                    - generic [ref=e332]:
                      - button "Scroll Left A" [disabled]:
                        - img
                        - generic: Scroll Left
                        - generic: A
                      - button "D Scroll Right" [ref=e333] [cursor=pointer]:
                        - generic [ref=e334]: D
                        - generic [ref=e335]: Scroll Right
                        - img
                  - button "Add Line Item" [ref=e336] [cursor=pointer]:
                    - img
                    - text: Add Line Item
                - table [ref=e339]:
                  - rowgroup [ref=e352]:
                    - row "# Description Qty Unit Price GL Code Tax Type Tax Name Tax % Tax Amt Total" [ref=e353]:
                      - columnheader "#" [ref=e354]
                      - columnheader "Description" [ref=e355]: Description*
                      - columnheader "Qty" [ref=e356]: Qty*
                      - columnheader "Unit Price" [ref=e357]
                      - columnheader "GL Code" [ref=e358]: GL Code*
                      - columnheader "Tax Type" [ref=e359]: Tax Type*
                      - columnheader "Tax Name" [ref=e360]
                      - columnheader "Tax %" [ref=e361]
                      - columnheader "Tax Amt" [ref=e362]
                      - columnheader "Total" [ref=e363]
                      - columnheader [ref=e364]
                  - rowgroup [ref=e365]:
                    - row "1 Test Item 2 100.00 Zero Rated Expenses 0 0.00 £200.00" [ref=e366]:
                      - cell "1" [ref=e367]
                      - cell "Test Item" [ref=e368]:
                        - textbox [ref=e369]: Test Item
                      - cell "2" [ref=e370]:
                        - textbox [ref=e371]: "2"
                      - cell "100.00" [ref=e372]:
                        - textbox [ref=e373]: "100.00"
                      - cell [ref=e374]:
                        - combobox [ref=e376] [cursor=pointer]:
                          - generic [ref=e377]: 310 - Cost of Goods Sold
                          - generic [ref=e378]:
                            - button [ref=e379]:
                              - img
                            - img
                      - cell [ref=e380]:
                        - combobox [ref=e382] [cursor=pointer]:
                          - generic [ref=e383]: ZERORATEDINPUT
                          - generic [ref=e384]:
                            - button [ref=e385]:
                              - img
                            - img
                      - cell "Zero Rated Expenses" [ref=e386]:
                        - generic [ref=e388]: Zero Rated Expenses
                      - cell "0" [ref=e389]:
                        - textbox [ref=e390]: "0"
                      - cell "0.00" [ref=e391]:
                        - textbox [ref=e392]: "0.00"
                      - cell "£200.00" [ref=e393]
                      - cell [ref=e394]:
                        - button [ref=e395] [cursor=pointer]:
                          - img
              - generic [ref=e398]:
                - heading "Financial Summary" [level=3] [ref=e400]
                - generic [ref=e402]:
                  - generic [ref=e403]:
                    - generic [ref=e404]: "Subtotal of Line Items:"
                    - generic [ref=e405]:
                      - generic [ref=e406]: £
                      - textbox [ref=e407]: "200.00"
                  - generic [ref=e408]:
                    - generic [ref=e409]: "Discount Amount:"
                    - generic [ref=e410]:
                      - generic [ref=e411]: £
                      - textbox [ref=e412]: "0.00"
                  - generic [ref=e413]:
                    - generic [ref=e414]: "Tax Amount (as read from invoice):"
                    - generic [ref=e415]:
                      - generic [ref=e416]: £
                      - textbox [ref=e417]: "0.00"
                  - generic [ref=e418]:
                    - generic [ref=e419]: "Sum of Taxes of line items:"
                    - generic [ref=e420]: £0.00
                  - generic [ref=e421]:
                    - generic [ref=e422]: "Gross Total:"
                    - generic [ref=e423]:
                      - generic [ref=e424]: £
                      - textbox [ref=e425]: "200.00"
                  - generic [ref=e426]:
                    - generic [ref=e427]: "Advance Paid:"
                    - generic [ref=e428]:
                      - generic [ref=e429]: £
                      - textbox [ref=e430]: "0.00"
                  - generic [ref=e431]:
                    - generic [ref=e432]: "Total Due:"
                    - generic [ref=e434]: £200.00
              - generic [ref=e435]:
                - heading "History" [level=3] [ref=e437]
                - table [ref=e443]:
                  - rowgroup [ref=e444]:
                    - row "Date/Time Event User/Role Status Change Description" [ref=e445]:
                      - columnheader "Date/Time" [ref=e446]:
                        - generic [ref=e447]: Date/Time
                      - columnheader "Event" [ref=e448]
                      - columnheader "User/Role" [ref=e449]
                      - columnheader "Status Change" [ref=e450]
                      - columnheader "Description" [ref=e451]
                  - rowgroup [ref=e452]:
                    - row "26/06/2026 10:09:06 IST Invoice uploaded and submitted for approval (4-eye) Mr Automation Admin (Client Admin) None Pending Approval Invoice uploaded and submitted for approval (4-eye)" [ref=e453]:
                      - cell "26/06/2026 10:09:06 IST" [ref=e454]
                      - cell "Invoice uploaded and submitted for approval (4-eye)" [ref=e455]
                      - cell "Mr Automation Admin (Client Admin)" [ref=e456]
                      - cell "None Pending Approval" [ref=e457]:
                        - generic [ref=e459]:
                          - generic [ref=e460]:
                            - generic [ref=e461]: None
                            - img [ref=e462]
                          - generic [ref=e465]: Pending Approval
                      - cell "Invoice uploaded and submitted for approval (4-eye)" [ref=e466]
              - generic [ref=e467]:
                - heading "Attachments" [level=3] [ref=e469]
                - generic [ref=e471]:
                  - button "Add Attachment" [ref=e474] [cursor=pointer]:
                    - img
                    - text: Add Attachment
                  - paragraph [ref=e475]: No attachments yet. Click "Add Attachment" to upload files.
        - button "Open support chat" [ref=e476]:
          - img [ref=e477]
          - text: Help
  - region "Notifications (F8)":
    - list
  - alert [ref=e483]:
    - generic [ref=e485]:
      - generic [ref=e486]: Error while posting Invoice to the accounting system
      - generic [ref=e487]: Unable to process the invoice with Xero at the moment. Please try again later, or save it as a draft and submit it later.
    - button "✕" [ref=e489] [cursor=pointer]
```

# Test source

```ts
  1  | import { test, expect } from '../utils/approverFixture.js';
  2  | import { BASE_URL } from '../utils/config.js';
  3  | import type { Page, Locator } from '@playwright/test';
  4  | 
  5  | test('approve invoice', async ({ page }) => {
  6  |   await page.goto(`${BASE_URL}/approvals`);
  7  | 
  8  |   await expect(
  9  |     page.getByRole('heading', { name: /Approval Management/i })
  10 |   ).toBeVisible({ timeout: 30_000 });
  11 | 
  12 |   const invoiceSection = getApprovalSection(page, /^Invoice(?:\s*\(\d+\))?$/i);
  13 | 
  14 |   const pendingInvoiceRow = invoiceSection
  15 |     .locator('tbody tr')
  16 |     .filter({ has: page.getByText(/Pending Approval/i) })
  17 |     .filter({ has: page.getByRole('button', { name: /^Approve$/i }) })
  18 |     .first();
  19 | 
  20 |   await expect(pendingInvoiceRow).toBeVisible({ timeout: 30_000 });
  21 | 
  22 |   await pendingInvoiceRow
  23 |     .getByRole('button', { name: /^Approve$/i })
  24 |     .click();
  25 | 
  26 |   await page.getByRole('button', { name: /Confirm Approval/i }).click();
  27 | 
  28 |   await expectApprovedTab(page);
  29 | 
  30 |   await page.getByRole('button', { name: /^Refresh( Invoice)?$/i }).click();
  31 | });
  32 | 
  33 | async function expectApprovedTab(page: Page): Promise<void> {
  34 |   const approvedTab = page.getByRole('tab', { name: /^Approved$/i });
  35 | 
> 36 |   await expect(approvedTab).toBeVisible({ timeout: 30_000 });
     |                             ^ Error: expect(locator).toBeVisible() failed
  37 | 
  38 |   await expect(approvedTab).toHaveAttribute('aria-selected', 'true', {
  39 |     timeout: 30_000,
  40 |   });
  41 | }
  42 | 
  43 | function getApprovalSection(page: Page, sectionTitle: RegExp): Locator {
  44 |   return page
  45 |     .getByText(sectionTitle)
  46 |     .locator('xpath=ancestor::*[.//table][1]');
  47 | }
```