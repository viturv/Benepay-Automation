# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: PaymentsPage\BulkPayments\International\IsoBulkFile.spec.ts >> upload bulk payment file
- Location: tests\PaymentsPage\BulkPayments\International\IsoBulkFile.spec.ts:19:1

# Error details

```
Test timeout of 90000ms exceeded.
```

```
Error: locator.click: Test timeout of 90000ms exceeded.
Call log:
  - waiting for getByText('International ISO 20022 (XML)')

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
                - heading [level=1]: Payments
                - paragraph: Track and manage all payment transactions.
              - generic:
                - tablist:
                  - tab: All Payments
                  - tab: Payment Batches
                  - tab [selected]: Bulk Payments
                  - tab: Transfers
                  - tab: Single Payments
                - tabpanel:
                  - generic:
                    - generic:
                      - generic:
                        - generic:
                          - button:
                            - text: Supported file formats
                            - img
                          - button:
                            - img
                            - text: Upload File
                    - generic:
                      - generic:
                        - heading [level=3]: Filters
                      - generic:
                        - generic:
                          - generic:
                            - text: Bulk File Name
                            - generic:
                              - img
                              - textbox:
                                - /placeholder: Search files...
                          - generic:
                            - text: File Type
                            - combobox:
                              - generic: All
                              - generic:
                                - img
                          - generic:
                            - text: Status
                            - button:
                              - generic: Filter by status
                              - img
                          - generic:
                            - text: Clients
                            - combobox:
                              - generic: All
                              - generic:
                                - img
                          - generic:
                            - text: Upload Date
                            - button:
                              - img
                              - generic: Select Date
                              - img
                          - generic:
                            - text: Scheduled Release Date
                            - button:
                              - img
                              - generic: Select Date
                              - img
                          - generic:
                            - generic:
                              - button: Clear Filters
                              - button: Apply Filters
                    - generic:
                      - generic:
                        - generic:
                          - generic:
                            - checkbox
                            - generic: Show Validation with Errors
                          - button:
                            - img
                            - text: Refresh
                      - generic:
                        - generic:
                          - table:
                            - rowgroup:
                              - row:
                                - columnheader:
                                  - checkbox
                                - columnheader:
                                  - generic:
                                    - text: File Name
                                    - img
                                - columnheader:
                                  - generic:
                                    - text: Format
                                    - img
                                - columnheader:
                                  - generic:
                                    - text: Client
                                    - img
                                - columnheader:
                                  - generic:
                                    - text: Uploaded On
                                    - img
                                - columnheader:
                                  - generic:
                                    - text: Total Amount
                                    - img
                                - columnheader:
                                  - generic:
                                    - text: Total Records
                                    - img
                                - columnheader:
                                  - generic:
                                    - text: Status
                                    - img
                                - columnheader:
                                  - generic:
                                    - text: Release Date
                                    - img
                                - columnheader: Approval Progress
                                - columnheader: Actions
                            - rowgroup:
                              - row:
                                - cell
                                - cell:
                                  - generic:
                                    - img
                                    - generic: HEL PAYMENT.xlsx
                                - cell:
                                  - generic: International XLSX
                                - cell: Sports Club
                                - cell: 19/11/2026 17:09:01 GMT
                                - cell: GBP 60,210.00
                                - cell: "1"
                                - cell:
                                  - generic:
                                    - generic: Validation Passed
                                - cell: 19/11/2026
                                - cell:
                                  - generic:
                                    - generic:
                                      - img
                                      - generic: Not Required
                                - cell:
                                  - button:
                                    - img
                              - row:
                                - cell
                                - cell:
                                  - generic:
                                    - img
                                    - generic: USD-12-11-2026.xlsx
                                - cell:
                                  - generic: International XLSX
                                - cell: Soho Theatre Bar Ltd
                                - cell: 12/11/2026 16:34:16 GMT
                                - cell: USD 125.50
                                - cell: "1"
                                - cell:
                                  - generic:
                                    - generic: Sent for execution
                                - cell: 12/11/2026
                                - cell:
                                  - generic:
                                    - generic:
                                      - generic:
                                        - img
                                        - img
                                      - generic: Two (6 Eye)
                                - cell:
                                  - button:
                                    - img
                              - row:
                                - cell
                                - cell:
                                  - generic:
                                    - img
                                    - generic: SampleInternationalCSVTest.csv
                                - cell:
                                  - generic: International CSV
                                - cell: Sports Club
                                - cell: 10/11/2026 10:36:15 GMT
                                - cell: GBP 1.01
                                - cell: "1"
                                - cell:
                                  - generic:
                                    - generic: Validation Passed
                                - cell: 19/11/2026
                                - cell:
                                  - generic:
                                    - generic:
                                      - img
                                      - generic: Not Required
                                - cell:
                                  - button:
                                    - img
                              - row:
                                - cell
                                - cell:
                                  - generic:
                                    - img
                                    - generic: SampleInternationalCSV (3).csv
                                - cell:
                                  - generic: International CSV
                                - cell: Sports Club
                                - cell: 10/11/2026 10:30:46 GMT
                                - cell: GBP 1.01
                                - cell: "1"
                                - cell:
                                  - generic:
                                    - generic: Validation Passed
                                - cell: 10/11/2026
                                - cell:
                                  - generic:
                                    - generic:
                                      - img
                                      - generic: Not Required
                                - cell:
                                  - button:
                                    - img
                              - row:
                                - cell
                                - cell:
                                  - generic:
                                    - img
                                    - generic: ultimate bene.csv
                                - cell:
                                  - generic: International CSV
                                - cell: Unknown Client
                                - cell: 23/10/2026 18:06:05 IST
                                - cell: GBP 444.00
                                - cell: "2"
                                - cell:
                                  - generic:
                                    - generic: Sent for execution
                                - cell: 29/10/2026
                                - cell:
                                  - generic:
                                    - generic:
                                      - img
                                      - generic: Not Required
                                - cell:
                                  - button:
                                    - img
                              - row:
                                - cell
                                - cell:
                                  - generic:
                                    - img
                                    - generic: ultimate bene.csv
                                - cell:
                                  - generic: International CSV
                                - cell: Unknown Client
                                - cell: 23/10/2026 18:05:34 IST
                                - cell: GBP 444.00
                                - cell: "2"
                                - cell:
                                  - generic:
                                    - generic: Sent for execution
                                - cell: 23/10/2026
                                - cell:
                                  - generic:
                                    - generic:
                                      - img
                                      - generic: Not Required
                                - cell:
                                  - button:
                                    - img
                              - row:
                                - cell
                                - cell:
                                  - generic:
                                    - img
                                    - generic: ultimate bene.csv
                                - cell:
                                  - generic: International CSV
                                - cell: Unknown Client
                                - cell: 23/10/2026 15:33:53 IST
                                - cell: GBP 444.00
                                - cell: "2"
                                - cell:
                                  - generic:
                                    - generic: Sent for execution
                                - cell: 29/10/2026
                                - cell:
                                  - generic:
                                    - generic:
                                      - img
                                      - generic: Not Required
                                - cell:
                                  - button:
                                    - img
                              - row:
                                - cell
                                - cell:
                                  - generic:
                                    - img
                                    - generic: ultimate bene.csv
                                - cell:
                                  - generic: International CSV
                                - cell: Unknown Client
                                - cell: 23/10/2026 15:31:34 IST
                                - cell: GBP 444.00
                                - cell: "2"
                                - cell:
                                  - generic:
                                    - generic: Sent for execution
                                - cell: 28/10/2026
                                - cell:
                                  - generic:
                                    - generic:
                                      - img
                                      - generic: Not Required
                                - cell:
                                  - button:
                                    - img
                              - row:
                                - cell
                                - cell:
                                  - generic:
                                    - img
                                    - generic: testing-USD (1).xlsx
                                - cell:
                                  - generic: International XLSX
                                - cell: Unknown Client
                                - cell: 16/10/2026 17:26:57 IST
                                - cell: USD 40.00
                                - cell: "1"
                                - cell:
                                  - generic:
                                    - generic: Sent for execution
                                - cell: 16/10/2026
                                - cell:
                                  - generic:
                                    - generic:
                                      - img
                                      - generic: Not Required
                                - cell:
                                  - button:
                                    - img
                              - row:
                                - cell
                                - cell:
                                  - generic:
                                    - img
                                    - generic: testing-USD.xlsx
                                - cell:
                                  - generic: International XLSX
                                - cell: Unknown Client
                                - cell: 08/10/2026 17:01:11 IST
                                - cell: USD 40.00
                                - cell: "1"
                                - cell:
                                  - generic:
                                    - generic: Completed
                                - cell: 08/10/2026
                                - cell:
                                  - generic:
                                    - generic:
                                      - img
                                      - generic: Not Required
                                - cell:
                                  - button:
                                    - img
                        - generic:
                          - generic:
                            - generic: Showing 1 to 10 of 389 files
                          - generic:
                            - generic:
                              - generic: "Show:"
                              - combobox:
                                - generic: "10"
                                - img
                            - generic:
                              - button [disabled]:
                                - img
                              - generic: Page 1 of 39
                              - button:
                                - img
            - button:
              - img
              - text: Help
    - list
  - dialog:
    - generic:
      - heading [level=2]: Upload Bulk Payment File
    - generic:
      - generic:
        - generic: Select Client *
        - combobox:
          - generic: GreenLife Hospitals
          - generic:
            - button:
              - img
            - img
      - generic:
        - generic: Select File Format *
        - combobox [expanded]:
          - generic: Select file format...
          - generic:
            - img
      - generic:
        - text: File Description (Optional)
        - textbox:
          - /placeholder: Enter description about the file...
      - generic:
        - generic: Select File *
        - button
      - generic:
        - text: Supporting Attachments (Optional)
        - generic:
          - button
      - generic:
        - button: Cancel
        - button [disabled]:
          - img
          - text: Upload File
    - button:
      - img
      - generic: Close
  - dialog [ref=e2]:
    - generic [ref=e3]:
      - generic [ref=e5]:
        - img [ref=e6]
        - combobox [expanded] [active] [ref=e9]
      - listbox "Suggestions" [ref=e10]:
        - group [ref=e12]:
          - option "International CSV (CSV)" [selected] [ref=e13] [cursor=pointer]:
            - img [ref=e14]
            - generic "International CSV (CSV)" [ref=e16]
          - option "International XLSX (XlSX)" [ref=e17] [cursor=pointer]:
            - img [ref=e18]
            - generic "International XLSX (XlSX)" [ref=e20]
```

# Test source

```ts
  1   | import { test, expect } from '../../../utils/adminFixture.js';
  2   | import { BASE_URL } from '../../../utils/config.js';
  3   | import path from 'path';
  4   | import type { Page, Locator } from '@playwright/test';
  5   | 
  6   | test.setTimeout(90_000);
  7   | 
  8   | const filePath = path.resolve('BulkFile', 'BulkFile.xml');
  9   | 
  10  | const invalidStatusPattern =
  11  |   /Validation with Errors|Validation Failed|VALIDATION FAILED|Invalid/i;
  12  | 
  13  | const validStatusPattern =
  14  |   /Validation Passed|Validation Successful|VALIDATION SUCCESSFUL|Valid/i;
  15  | 
  16  | const submissionSuccessPattern =
  17  |   /Bulk payment file with \d+ valid payment\(s\) has been submitted for approval/i;
  18  | 
  19  | test('upload bulk payment file', async ({ page }) => {
  20  |   await page.goto(`${BASE_URL}/payments`);
  21  |   await page.getByRole('tab', { name: 'Bulk Payments' }).click();
  22  | 
  23  |   await page.getByRole('button', { name: 'Upload File' }).click();
  24  | 
  25  |   await page.getByRole('combobox').filter({ hasText: 'Select client...' }).click();
  26  |   await page.getByRole('option', { name: 'GreenLife Hospitals' }).click();
  27  | 
  28  |   await page.getByRole('combobox').filter({ hasText: 'Select file format...' }).click();
> 29  |   await page.getByText('International ISO 20022 (XML)').click();
      |                                                         ^ Error: locator.click: Test timeout of 90000ms exceeded.
  30  | 
  31  |   await page.getByRole('combobox').filter({ hasText: 'Select debit account...' }).click();
  32  |   await page.getByText('benepay - GBP').click();
  33  | 
  34  |   await selectProcessingDate(page);
  35  | 
  36  |   await page.locator('input[type="file"]').setInputFiles(filePath);
  37  | 
  38  |   await page.getByRole('button', { name: 'Upload File' }).click();
  39  | 
  40  |   const fileInfoModal = await waitForFileInfoModal(page);
  41  | 
  42  |   const fileStatus = await getStatusValue(fileInfoModal, 'FILE STATUS');
  43  |   const validationStatus = await getStatusValue(fileInfoModal, 'VALIDATION STATUS');
  44  | 
  45  |   console.log(`File Status: ${fileStatus}`);
  46  |   console.log(`Validation Status: ${validationStatus}`);
  47  | 
  48  |   if (invalidStatusPattern.test(fileStatus) || invalidStatusPattern.test(validationStatus)) {
  49  |     throw new Error(
  50  |       `Stopping test because uploaded file validation failed.\nFile Status: ${fileStatus}\nValidation Status: ${validationStatus}`,
  51  |     );
  52  |   }
  53  | 
  54  |   expect(
  55  |     validStatusPattern.test(validationStatus),
  56  |     `Expected validation to pass, but got: ${validationStatus}`,
  57  |   ).toBeTruthy();
  58  | 
  59  |   await page.getByRole('button', { name: 'Proceed' }).click();
  60  | 
  61  |   const duplicateDialog = page.getByRole('dialog', { name: /Potential Duplicate Payment Detected/i });
  62  |   const submissionMessage = page.getByText(submissionSuccessPattern);
  63  | 
  64  |   await expect(duplicateDialog.or(submissionMessage)).toBeVisible({ timeout: 30_000 });
  65  | 
  66  |   if (await duplicateDialog.isVisible()) {
  67  |     await duplicateDialog.getByRole('button', { name: 'Proceed Anyway' }).click();
  68  |   }
  69  | 
  70  |   await expect(submissionMessage).toBeVisible({ timeout: 30_000 });
  71  | 
  72  |   console.log(`Bulk payment submission message: ${await submissionMessage.innerText()}`);
  73  | });
  74  | 
  75  | async function waitForFileInfoModal(page: Page): Promise<Locator> {
  76  |   const fileInfoModal = page
  77  |     .locator('[role="dialog"], [class*="modal"], [class*="dialog"]')
  78  |     .filter({ hasText: 'File Information' })
  79  |     .last();
  80  | 
  81  |   await expect(fileInfoModal).toBeVisible({ timeout: 60_000 });
  82  | 
  83  |   await expect(fileInfoModal.getByText('File Information')).toBeVisible({
  84  |     timeout: 30_000,
  85  |   });
  86  | 
  87  |   return fileInfoModal;
  88  | }
  89  | 
  90  | async function getStatusValue(modal: Locator, label: string): Promise<string> {
  91  |   const labelLocator = modal.getByText(new RegExp(`^${label}$`, 'i')).first();
  92  | 
  93  |   await expect(labelLocator).toBeVisible({ timeout: 30_000 });
  94  | 
  95  |   const statusBlock = labelLocator.locator(
  96  |     'xpath=ancestor::div[contains(@class,"space-y") or contains(@class,"flex") or contains(@class,"grid")][1]',
  97  |   );
  98  | 
  99  |   const text = (await statusBlock.innerText()).trim();
  100 | 
  101 |   const value = text
  102 |     .replace(new RegExp(label, 'i'), '')
  103 |     .replace(/\s+/g, ' ')
  104 |     .trim();
  105 | 
  106 |   if (!value) {
  107 |     throw new Error(`Could not capture value for ${label}. Block text: ${text}`);
  108 |   }
  109 | 
  110 |   return value;
  111 | }
  112 | 
  113 | async function selectProcessingDate(page: Page): Promise<void> {
  114 |   await page.getByRole('button', { name: 'Select Processing Date' }).click();
  115 | 
  116 |   const today = new Date();
  117 | 
  118 |   for (let i = 0; i < 7; i++) {
  119 |     const date = new Date();
  120 |     date.setDate(today.getDate() + i);
  121 | 
  122 |     const dayCells = await page
  123 |       .getByRole('gridcell', { name: String(date.getDate()), exact: true })
  124 |       .all();
  125 | 
  126 |     for (const day of dayCells) {
  127 |       if ((await day.isVisible()) && (await day.isEnabled())) {
  128 |         await day.click();
  129 |         return;
```