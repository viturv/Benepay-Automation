# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: PaymentsPage\BulkPayments\International\IsoSubmitFromDraft.spec.ts >> Submit Bulk File From Draft
- Location: tests\PaymentsPage\BulkPayments\International\IsoSubmitFromDraft.spec.ts:7:1

# Error details

```
Test timeout of 90000ms exceeded.
```

```
Error: locator.click: Test timeout of 90000ms exceeded.
Call log:
  - waiting for getByRole('combobox').filter({ hasText: 'All Types' })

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
            - heading "Payments" [level=1] [ref=e120]
            - paragraph [ref=e121]: Track and manage all payment transactions.
          - generic [ref=e122]:
            - tablist [ref=e123]:
              - tab "All Payments" [ref=e124] [cursor=pointer]
              - tab "Payment Batches" [ref=e125] [cursor=pointer]
              - tab "Bulk Payments" [active] [selected] [ref=e126] [cursor=pointer]
              - tab "Transfers" [ref=e127] [cursor=pointer]
              - tab "Single Payments" [ref=e128] [cursor=pointer]
            - tabpanel "Bulk Payments" [ref=e129]:
              - generic [ref=e130]:
                - generic [ref=e133]:
                  - button "Supported file formats" [ref=e134] [cursor=pointer]:
                    - text: Supported file formats
                    - img [ref=e135]
                  - button "Upload File" [ref=e137] [cursor=pointer]:
                    - img
                    - text: Upload File
                - generic [ref=e138]:
                  - heading "Filters" [level=3] [ref=e140]
                  - generic [ref=e142]:
                    - generic [ref=e143]:
                      - text: Bulk File Name
                      - generic [ref=e144]:
                        - img [ref=e145]
                        - textbox "Bulk File Name" [ref=e148]:
                          - /placeholder: Search files...
                    - generic [ref=e149]:
                      - text: File Type
                      - combobox "All" [ref=e150] [cursor=pointer]:
                        - generic "All" [ref=e151]
                        - generic [ref=e152]:
                          - img
                    - generic [ref=e153]:
                      - text: Status
                      - button "Status" [ref=e154] [cursor=pointer]:
                        - generic [ref=e155]: Filter by status
                        - img [ref=e156]
                    - generic [ref=e158]:
                      - text: Clients
                      - combobox "All" [ref=e159] [cursor=pointer]:
                        - generic "All" [ref=e160]
                        - generic [ref=e161]:
                          - img
                    - generic [ref=e162]:
                      - text: Upload Date
                      - button "Select Date" [ref=e163] [cursor=pointer]:
                        - img [ref=e164]
                        - generic [ref=e166]: Select Date
                        - img [ref=e167]
                    - generic [ref=e169]:
                      - text: Scheduled Release Date
                      - button "Select Date" [ref=e170] [cursor=pointer]:
                        - img [ref=e171]
                        - generic [ref=e173]: Select Date
                        - img [ref=e174]
                    - generic [ref=e177]:
                      - button "Clear Filters" [ref=e178] [cursor=pointer]
                      - button "Apply Filters" [ref=e179] [cursor=pointer]
                - generic [ref=e180]:
                  - generic [ref=e182]:
                    - generic [ref=e183]:
                      - checkbox "Show Validation with Errors" [ref=e184] [cursor=pointer]
                      - generic [ref=e185] [cursor=pointer]: Show Validation with Errors
                    - button "Refresh" [ref=e186] [cursor=pointer]:
                      - img
                      - text: Refresh
                  - generic [ref=e187]:
                    - table [ref=e189]:
                      - rowgroup [ref=e190]:
                        - row "File Name Format Client Uploaded On Total Amount Total Records Status Release Date Approval Progress Actions" [ref=e191]:
                          - columnheader [ref=e192]:
                            - checkbox [ref=e193] [cursor=pointer]
                          - columnheader "File Name" [ref=e194] [cursor=pointer]:
                            - generic [ref=e195]:
                              - text: File Name
                              - img [ref=e196]
                          - columnheader "Format" [ref=e199] [cursor=pointer]:
                            - generic [ref=e200]:
                              - text: Format
                              - img [ref=e201]
                          - columnheader "Client" [ref=e204] [cursor=pointer]:
                            - generic [ref=e205]:
                              - text: Client
                              - img [ref=e206]
                          - columnheader "Uploaded On" [ref=e209] [cursor=pointer]:
                            - generic [ref=e210]:
                              - text: Uploaded On
                              - img [ref=e211]
                          - columnheader "Total Amount" [ref=e213] [cursor=pointer]:
                            - generic [ref=e214]:
                              - text: Total Amount
                              - img [ref=e215]
                          - columnheader "Total Records" [ref=e218] [cursor=pointer]:
                            - generic [ref=e219]:
                              - text: Total Records
                              - img [ref=e220]
                          - columnheader "Status" [ref=e223] [cursor=pointer]:
                            - generic [ref=e224]:
                              - text: Status
                              - img [ref=e225]
                          - columnheader "Release Date" [ref=e228] [cursor=pointer]:
                            - generic [ref=e229]:
                              - text: Release Date
                              - img [ref=e230]
                          - columnheader "Approval Progress" [ref=e233]
                          - columnheader "Actions" [ref=e234]
                      - rowgroup [ref=e235]:
                        - row "HEL PAYMENT.xlsx International XLSX Sports Club 19/11/2026 17:09:01 GMT GBP 60,210.00 1 Validation Passed 19/11/2026 Not Required" [ref=e236] [cursor=pointer]:
                          - cell [ref=e237]
                          - cell "HEL PAYMENT.xlsx" [ref=e239]:
                            - generic [ref=e240]:
                              - img [ref=e241]
                              - generic [ref=e244]: HEL PAYMENT.xlsx
                          - cell "International XLSX" [ref=e245]:
                            - generic [ref=e246]: International XLSX
                          - cell "Sports Club" [ref=e247]
                          - cell "19/11/2026 17:09:01 GMT" [ref=e248]
                          - cell "GBP 60,210.00" [ref=e249]
                          - cell "1" [ref=e250]
                          - cell "Validation Passed" [ref=e251]:
                            - generic [ref=e253]: Validation Passed
                          - cell "19/11/2026" [ref=e254]
                          - cell "Not Required" [ref=e255]:
                            - generic [ref=e257]:
                              - img [ref=e258]
                              - generic [ref=e261]: Not Required
                          - cell [ref=e262]:
                            - button [ref=e263]:
                              - img
                        - row "USD-12-11-2026.xlsx International XLSX Soho Theatre Bar Ltd 12/11/2026 16:34:16 GMT USD 125.50 1 Sent for execution 12/11/2026 Two (6 Eye)" [ref=e264] [cursor=pointer]:
                          - cell [ref=e265]
                          - cell "USD-12-11-2026.xlsx" [ref=e267]:
                            - generic [ref=e268]:
                              - img [ref=e269]
                              - generic [ref=e272]: USD-12-11-2026.xlsx
                          - cell "International XLSX" [ref=e273]:
                            - generic [ref=e274]: International XLSX
                          - cell "Soho Theatre Bar Ltd" [ref=e275]
                          - cell "12/11/2026 16:34:16 GMT" [ref=e276]
                          - cell "USD 125.50" [ref=e277]
                          - cell "1" [ref=e278]
                          - cell "Sent for execution" [ref=e279]:
                            - generic [ref=e281]: Sent for execution
                          - cell "12/11/2026" [ref=e282]
                          - cell "Two (6 Eye)" [ref=e283]:
                            - generic [ref=e285]:
                              - generic [ref=e286]:
                                - img [ref=e287]
                                - img [ref=e289]
                              - generic [ref=e291]: Two (6 Eye)
                          - cell [ref=e292]:
                            - button [ref=e293]:
                              - img
                        - row "SampleInternationalCSVTest.csv International CSV Sports Club 10/11/2026 10:36:15 GMT GBP 1.01 1 Validation Passed 19/11/2026 Not Required" [ref=e294] [cursor=pointer]:
                          - cell [ref=e295]
                          - cell "SampleInternationalCSVTest.csv" [ref=e297]:
                            - generic [ref=e298]:
                              - img [ref=e299]
                              - generic [ref=e302]: SampleInternationalCSVTest.csv
                          - cell "International CSV" [ref=e303]:
                            - generic [ref=e304]: International CSV
                          - cell "Sports Club" [ref=e305]
                          - cell "10/11/2026 10:36:15 GMT" [ref=e306]
                          - cell "GBP 1.01" [ref=e307]
                          - cell "1" [ref=e308]
                          - cell "Validation Passed" [ref=e309]:
                            - generic [ref=e311]: Validation Passed
                          - cell "19/11/2026" [ref=e312]
                          - cell "Not Required" [ref=e313]:
                            - generic [ref=e315]:
                              - img [ref=e316]
                              - generic [ref=e319]: Not Required
                          - cell [ref=e320]:
                            - button [ref=e321]:
                              - img
                        - row "SampleInternationalCSV (3).csv International CSV Sports Club 10/11/2026 10:30:46 GMT GBP 1.01 1 Validation Passed 10/11/2026 Not Required" [ref=e322] [cursor=pointer]:
                          - cell [ref=e323]
                          - cell "SampleInternationalCSV (3).csv" [ref=e325]:
                            - generic [ref=e326]:
                              - img [ref=e327]
                              - generic [ref=e330]: SampleInternationalCSV (3).csv
                          - cell "International CSV" [ref=e331]:
                            - generic [ref=e332]: International CSV
                          - cell "Sports Club" [ref=e333]
                          - cell "10/11/2026 10:30:46 GMT" [ref=e334]
                          - cell "GBP 1.01" [ref=e335]
                          - cell "1" [ref=e336]
                          - cell "Validation Passed" [ref=e337]:
                            - generic [ref=e339]: Validation Passed
                          - cell "10/11/2026" [ref=e340]
                          - cell "Not Required" [ref=e341]:
                            - generic [ref=e343]:
                              - img [ref=e344]
                              - generic [ref=e347]: Not Required
                          - cell [ref=e348]:
                            - button [ref=e349]:
                              - img
                        - row "ultimate bene.csv International CSV Unknown Client 23/10/2026 18:06:05 IST GBP 444.00 2 Sent for execution 29/10/2026 Not Required" [ref=e350] [cursor=pointer]:
                          - cell [ref=e351]
                          - cell "ultimate bene.csv" [ref=e353]:
                            - generic [ref=e354]:
                              - img [ref=e355]
                              - generic [ref=e358]: ultimate bene.csv
                          - cell "International CSV" [ref=e359]:
                            - generic [ref=e360]: International CSV
                          - cell "Unknown Client" [ref=e361]
                          - cell "23/10/2026 18:06:05 IST" [ref=e362]
                          - cell "GBP 444.00" [ref=e363]
                          - cell "2" [ref=e364]
                          - cell "Sent for execution" [ref=e365]:
                            - generic [ref=e367]: Sent for execution
                          - cell "29/10/2026" [ref=e368]
                          - cell "Not Required" [ref=e369]:
                            - generic [ref=e371]:
                              - img [ref=e372]
                              - generic [ref=e375]: Not Required
                          - cell [ref=e376]:
                            - button [ref=e377]:
                              - img
                        - row "ultimate bene.csv International CSV Unknown Client 23/10/2026 18:05:34 IST GBP 444.00 2 Sent for execution 23/10/2026 Not Required" [ref=e378] [cursor=pointer]:
                          - cell [ref=e379]
                          - cell "ultimate bene.csv" [ref=e381]:
                            - generic [ref=e382]:
                              - img [ref=e383]
                              - generic [ref=e386]: ultimate bene.csv
                          - cell "International CSV" [ref=e387]:
                            - generic [ref=e388]: International CSV
                          - cell "Unknown Client" [ref=e389]
                          - cell "23/10/2026 18:05:34 IST" [ref=e390]
                          - cell "GBP 444.00" [ref=e391]
                          - cell "2" [ref=e392]
                          - cell "Sent for execution" [ref=e393]:
                            - generic [ref=e395]: Sent for execution
                          - cell "23/10/2026" [ref=e396]
                          - cell "Not Required" [ref=e397]:
                            - generic [ref=e399]:
                              - img [ref=e400]
                              - generic [ref=e403]: Not Required
                          - cell [ref=e404]:
                            - button [ref=e405]:
                              - img
                        - row "ultimate bene.csv International CSV Unknown Client 23/10/2026 15:33:53 IST GBP 444.00 2 Sent for execution 29/10/2026 Not Required" [ref=e406] [cursor=pointer]:
                          - cell [ref=e407]
                          - cell "ultimate bene.csv" [ref=e409]:
                            - generic [ref=e410]:
                              - img [ref=e411]
                              - generic [ref=e414]: ultimate bene.csv
                          - cell "International CSV" [ref=e415]:
                            - generic [ref=e416]: International CSV
                          - cell "Unknown Client" [ref=e417]
                          - cell "23/10/2026 15:33:53 IST" [ref=e418]
                          - cell "GBP 444.00" [ref=e419]
                          - cell "2" [ref=e420]
                          - cell "Sent for execution" [ref=e421]:
                            - generic [ref=e423]: Sent for execution
                          - cell "29/10/2026" [ref=e424]
                          - cell "Not Required" [ref=e425]:
                            - generic [ref=e427]:
                              - img [ref=e428]
                              - generic [ref=e431]: Not Required
                          - cell [ref=e432]:
                            - button [ref=e433]:
                              - img
                        - row "ultimate bene.csv International CSV Unknown Client 23/10/2026 15:31:34 IST GBP 444.00 2 Sent for execution 28/10/2026 Not Required" [ref=e434] [cursor=pointer]:
                          - cell [ref=e435]
                          - cell "ultimate bene.csv" [ref=e437]:
                            - generic [ref=e438]:
                              - img [ref=e439]
                              - generic [ref=e442]: ultimate bene.csv
                          - cell "International CSV" [ref=e443]:
                            - generic [ref=e444]: International CSV
                          - cell "Unknown Client" [ref=e445]
                          - cell "23/10/2026 15:31:34 IST" [ref=e446]
                          - cell "GBP 444.00" [ref=e447]
                          - cell "2" [ref=e448]
                          - cell "Sent for execution" [ref=e449]:
                            - generic [ref=e451]: Sent for execution
                          - cell "28/10/2026" [ref=e452]
                          - cell "Not Required" [ref=e453]:
                            - generic [ref=e455]:
                              - img [ref=e456]
                              - generic [ref=e459]: Not Required
                          - cell [ref=e460]:
                            - button [ref=e461]:
                              - img
                        - row "testing-USD (1).xlsx International XLSX Unknown Client 16/10/2026 17:26:57 IST USD 40.00 1 Sent for execution 16/10/2026 Not Required" [ref=e462] [cursor=pointer]:
                          - cell [ref=e463]
                          - cell "testing-USD (1).xlsx" [ref=e465]:
                            - generic [ref=e466]:
                              - img [ref=e467]
                              - generic [ref=e470]: testing-USD (1).xlsx
                          - cell "International XLSX" [ref=e471]:
                            - generic [ref=e472]: International XLSX
                          - cell "Unknown Client" [ref=e473]
                          - cell "16/10/2026 17:26:57 IST" [ref=e474]
                          - cell "USD 40.00" [ref=e475]
                          - cell "1" [ref=e476]
                          - cell "Sent for execution" [ref=e477]:
                            - generic [ref=e479]: Sent for execution
                          - cell "16/10/2026" [ref=e480]
                          - cell "Not Required" [ref=e481]:
                            - generic [ref=e483]:
                              - img [ref=e484]
                              - generic [ref=e487]: Not Required
                          - cell [ref=e488]:
                            - button [ref=e489]:
                              - img
                        - row "testing-USD.xlsx International XLSX Unknown Client 08/10/2026 17:01:11 IST USD 40.00 1 Completed 08/10/2026 Not Required" [ref=e490] [cursor=pointer]:
                          - cell [ref=e491]
                          - cell "testing-USD.xlsx" [ref=e493]:
                            - generic [ref=e494]:
                              - img [ref=e495]
                              - generic [ref=e498]: testing-USD.xlsx
                          - cell "International XLSX" [ref=e499]:
                            - generic [ref=e500]: International XLSX
                          - cell "Unknown Client" [ref=e501]
                          - cell "08/10/2026 17:01:11 IST" [ref=e502]
                          - cell "USD 40.00" [ref=e503]
                          - cell "1" [ref=e504]
                          - cell "Completed" [ref=e505]:
                            - generic [ref=e507]: Completed
                          - cell "08/10/2026" [ref=e508]
                          - cell "Not Required" [ref=e509]:
                            - generic [ref=e511]:
                              - img [ref=e512]
                              - generic [ref=e515]: Not Required
                          - cell [ref=e516]:
                            - button [ref=e517]:
                              - img
                    - generic [ref=e518]:
                      - generic [ref=e520]: Showing 1 to 10 of 389 files
                      - generic [ref=e521]:
                        - generic [ref=e522]:
                          - generic [ref=e523]: "Show:"
                          - combobox [ref=e524] [cursor=pointer]:
                            - generic: "10"
                            - img [ref=e525]
                        - generic [ref=e527]:
                          - button [disabled]:
                            - img
                          - generic [ref=e528]: Page 1 of 39
                          - button [ref=e529] [cursor=pointer]:
                            - img
        - button "Open support chat" [ref=e530]:
          - img [ref=e531]
          - text: Help
  - region "Notifications (F8)":
    - list
```

# Test source

```ts
  1  | import { test, expect } from '../../../utils/adminFixture.js';
  2  | import 'dotenv/config';
  3  | import { BASE_URL } from '../../../utils/config.js';
  4  | 
  5  | test.setTimeout(90_000);
  6  | 
  7  | test('Submit Bulk File From Draft', async ({ page }) => {
  8  |   await page.goto(`${BASE_URL}/payments`);
  9  |   await page.getByRole('tab', { name: 'Bulk Payments' }).click();
  10 | 
> 11 |   await page.getByRole('combobox').filter({ hasText: 'All Types' }).click();
     |                                                                     ^ Error: locator.click: Test timeout of 90000ms exceeded.
  12 |   await page.locator('span').filter({ hasText: 'International ISO' }).click();
  13 | 
  14 |   await page.getByRole('combobox').filter({ hasText: 'Filter by status' }).click();
  15 |   await page.getByRole('option', { name: 'Validation Passed' }).click();
  16 | 
  17 |   await page.getByRole('button', { name: 'Apply Filters' }).click();
  18 |   await page.waitForLoadState('networkidle');
  19 | 
  20 |   const firstRow = page.locator('tbody tr').first();
  21 |   await expect(firstRow).toBeVisible({ timeout: 30_000 });
  22 | 
  23 |   // Open 3 dots action menu from first row
  24 |   await firstRow.locator('button').last().click();
  25 | 
  26 |   // Click View Details
  27 |   await page.getByRole('menuitem', { name: 'View Details' }).click();
  28 | 
  29 |   // Wait for details screen/modal
  30 |   await expect(page.getByRole('button', { name: 'Proceed' })).toBeVisible({
  31 |     timeout: 30_000,
  32 |   });
  33 | 
  34 |   await page.getByRole('button', { name: 'Proceed' }).click();
  35 | 
  36 |   const duplicateDialog = page.getByRole('dialog', { name: /Potential Duplicate Payment Detected/i });
  37 |   const successMessage = page.getByText(/Validation Passed|Validation Successful|Success|Submitted successfully/i).last();
  38 | 
  39 |   await expect(duplicateDialog.or(successMessage)).toBeVisible({ timeout: 30_000 });
  40 | 
  41 |   if (await duplicateDialog.isVisible()) {
  42 |     await duplicateDialog.getByRole('button', { name: 'Proceed Anyway' }).click();
  43 |   }
  44 | 
  45 |   // After proceed, check success/validation status
  46 |   await expect(successMessage).toBeVisible({
  47 |     timeout: 30_000,
  48 |   });
  49 | });
```