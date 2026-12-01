# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: PaymentsPage\SinglePayments\SinglePaymentDuplicateWarning.spec.ts >> shows duplicate payment warning dialog and allows proceeding anyway on single payment submit
- Location: tests\PaymentsPage\SinglePayments\SinglePaymentDuplicateWarning.spec.ts:6:1

# Error details

```
Test timeout of 90000ms exceeded.
```

```
Error: locator.click: Test timeout of 90000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: /Create Quick Payment/i })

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
              - tab "All Payments" [selected] [ref=e124] [cursor=pointer]
              - tab "Payment Batches" [ref=e125] [cursor=pointer]
              - tab "Bulk Payments" [ref=e126] [cursor=pointer]
              - tab "Transfers" [ref=e127] [cursor=pointer]
              - tab "Single Payments" [ref=e128] [cursor=pointer]
            - tabpanel "All Payments" [ref=e129]:
              - generic [ref=e130]:
                - generic [ref=e131]:
                  - heading "Filters" [level=3] [ref=e133]
                  - generic [ref=e135]:
                    - generic [ref=e136]:
                      - text: Status
                      - combobox [ref=e137] [cursor=pointer]:
                        - generic [ref=e138]: All Statuses
                        - generic [ref=e139]:
                          - img
                    - generic [ref=e140]:
                      - text: BenePay Payment Id
                      - textbox "BenePay Payment Id" [ref=e141]:
                        - /placeholder: Benepay Payment Id
                    - generic [ref=e142]:
                      - text: Payment Type
                      - combobox "All" [ref=e143] [cursor=pointer]:
                        - generic "All" [ref=e144]
                        - generic [ref=e145]:
                          - img
                    - generic [ref=e146]:
                      - text: Client
                      - combobox "All" [ref=e147] [cursor=pointer]:
                        - generic "All" [ref=e148]
                        - generic [ref=e149]:
                          - img
                    - generic [ref=e150]:
                      - text: Supplier/Beneficiary
                      - combobox [disabled]:
                        - generic: All Suppliers/Beneficiaries
                        - generic:
                          - img
                    - generic [ref=e151]:
                      - text: Currency
                      - combobox [ref=e152] [cursor=pointer]:
                        - generic [ref=e153]: All Currencies
                        - img
                    - generic [ref=e154]:
                      - text: Create Date
                      - button "Select Date" [ref=e155] [cursor=pointer]:
                        - img [ref=e156]
                        - generic [ref=e158]: Select Date
                        - img [ref=e159]
                    - generic [ref=e161]:
                      - text: Execution Date
                      - button "Select Date" [ref=e162] [cursor=pointer]:
                        - img [ref=e163]
                        - generic [ref=e165]: Select Date
                        - img [ref=e166]
                    - generic [ref=e168]:
                      - button "Clear Filters" [ref=e169] [cursor=pointer]
                      - button "Apply Filters" [ref=e170] [cursor=pointer]
                - generic [ref=e174]:
                  - generic [ref=e176]:
                    - paragraph [ref=e178]: Double-click on any payment to view details
                    - generic [ref=e179]:
                      - button "Export Payments" [ref=e180] [cursor=pointer]:
                        - img
                        - text: Export Payments
                        - img
                      - button "Refresh" [ref=e181] [cursor=pointer]:
                        - img
                        - text: Refresh
                  - generic [ref=e183]:
                    - table [ref=e185]:
                      - rowgroup [ref=e186]:
                        - 'row "Payment # Amount Date Created Date Executed Status Approval Progress Client Supplier/Beneficiary Linked Invoices" [ref=e187]':
                          - 'columnheader "Payment #" [ref=e188] [cursor=pointer]':
                            - generic [ref=e189]:
                              - text: "Payment #"
                              - img [ref=e190]
                          - columnheader "Amount" [ref=e193] [cursor=pointer]:
                            - generic [ref=e194]:
                              - text: Amount
                              - img [ref=e195]
                          - columnheader "Date Created" [ref=e198] [cursor=pointer]:
                            - generic [ref=e199]:
                              - text: Date Created
                              - img [ref=e200]
                          - columnheader "Date Executed" [ref=e203] [cursor=pointer]:
                            - generic [ref=e204]:
                              - text: Date Executed
                              - img [ref=e205]
                          - columnheader "Status" [ref=e208]
                          - columnheader "Approval Progress" [ref=e209]
                          - columnheader "Client" [ref=e210] [cursor=pointer]:
                            - generic [ref=e211]:
                              - text: Client
                              - img [ref=e212]
                          - columnheader "Supplier/Beneficiary" [ref=e215] [cursor=pointer]:
                            - generic [ref=e216]:
                              - text: Supplier/Beneficiary
                              - img [ref=e217]
                          - columnheader "Linked Invoices" [ref=e220]
                      - rowgroup [ref=e221]:
                        - row "BP199-3597-5938-1 USD 125.50 12/11/2026 16:36:14 GMT 12/11/2026 16:36:39 GMT Sent For Execution Not Required Soho Theatre Bar Ltd Bank of America" [ref=e222] [cursor=pointer]:
                          - cell "BP199-3597-5938-1" [ref=e223]
                          - cell "USD 125.50" [ref=e224]
                          - cell "12/11/2026 16:36:14 GMT" [ref=e225]
                          - cell "12/11/2026 16:36:39 GMT" [ref=e226]
                          - cell "Sent For Execution" [ref=e227]:
                            - generic [ref=e228]: Sent For Execution
                          - cell "Not Required" [ref=e229]:
                            - generic [ref=e230]:
                              - img [ref=e231]
                              - generic [ref=e234]: Not Required
                          - cell "Soho Theatre Bar Ltd" [ref=e235]
                          - cell "Bank of America" [ref=e236]
                          - cell [ref=e237]
                        - row "PB199-1394-3061 USD 1,728.00 12/11/2026 16:25:27 GMT - Failed Not Required Soho Theatre Bar Ltd INV-US-1007" [ref=e238] [cursor=pointer]:
                          - cell "PB199-1394-3061" [ref=e239]
                          - cell "USD 1,728.00" [ref=e240]
                          - cell "12/11/2026 16:25:27 GMT" [ref=e241]
                          - cell "-" [ref=e242]
                          - cell "Failed" [ref=e243]:
                            - generic [ref=e244]: Failed
                          - cell "Not Required" [ref=e245]:
                            - generic [ref=e246]:
                              - img [ref=e247]
                              - generic [ref=e250]: Not Required
                          - cell "Soho Theatre Bar Ltd" [ref=e251]
                          - cell [ref=e252]
                          - cell "INV-US-1007" [ref=e253]:
                            - generic [ref=e255]: INV-US-1007
                        - row "PB199-1393-3085 GBP 2,000.00 12/11/2026 16:13:27 GMT 12/11/2026 16:14:39 GMT Sent For Execution Not Required Soho Theatre Bar Ltd Leo Travels TEST-USD" [ref=e256] [cursor=pointer]:
                          - cell "PB199-1393-3085" [ref=e257]
                          - cell "GBP 2,000.00" [ref=e258]
                          - cell "12/11/2026 16:13:27 GMT" [ref=e259]
                          - cell "12/11/2026 16:14:39 GMT" [ref=e260]
                          - cell "Sent For Execution" [ref=e261]:
                            - generic [ref=e262]: Sent For Execution
                          - cell "Not Required" [ref=e263]:
                            - generic [ref=e264]:
                              - img [ref=e265]
                              - generic [ref=e268]: Not Required
                          - cell "Soho Theatre Bar Ltd" [ref=e269]
                          - cell "Leo Travels" [ref=e270]
                          - cell "TEST-USD" [ref=e271]:
                            - generic [ref=e273]: TEST-USD
                        - row "PB199-1391-3059 GBP 24.00 11/11/2026 11:40:25 GMT 11/11/2026 11:42:25 GMT Sent For Execution Not Required Soho Theatre Bar Ltd soho 123" [ref=e274] [cursor=pointer]:
                          - cell "PB199-1391-3059" [ref=e275]
                          - cell "GBP 24.00" [ref=e276]
                          - cell "11/11/2026 11:40:25 GMT" [ref=e277]
                          - cell "11/11/2026 11:42:25 GMT" [ref=e278]
                          - cell "Sent For Execution" [ref=e279]:
                            - generic [ref=e280]: Sent For Execution
                          - cell "Not Required" [ref=e281]:
                            - generic [ref=e282]:
                              - img [ref=e283]
                              - generic [ref=e286]: Not Required
                          - cell "Soho Theatre Bar Ltd" [ref=e287]
                          - cell [ref=e288]
                          - cell "soho 123" [ref=e289]:
                            - generic [ref=e291]: soho 123
                        - row "BP195_3213_5885_2 GBP 432.00 29/10/2026 14:14:43 IST 29/10/2026 14:15:03 IST Sent For Execution Not Required Perpetual Income & Growth Investment Trust PL thar" [ref=e292] [cursor=pointer]:
                          - cell "BP195_3213_5885_2" [ref=e293]
                          - cell "GBP 432.00" [ref=e294]
                          - cell "29/10/2026 14:14:43 IST" [ref=e295]
                          - cell "29/10/2026 14:15:03 IST" [ref=e296]
                          - cell "Sent For Execution" [ref=e297]:
                            - generic [ref=e298]: Sent For Execution
                          - cell "Not Required" [ref=e299]:
                            - generic [ref=e300]:
                              - img [ref=e301]
                              - generic [ref=e304]: Not Required
                          - cell "Perpetual Income & Growth Investment Trust PL" [ref=e305]
                          - cell "thar" [ref=e306]
                          - cell [ref=e307]
                        - row "BP195_3213_5884_1 GBP 12.00 29/10/2026 14:14:43 IST 29/10/2026 14:14:53 IST Sent For Execution Not Required Perpetual Income & Growth Investment Trust PL enova" [ref=e308] [cursor=pointer]:
                          - cell "BP195_3213_5884_1" [ref=e309]
                          - cell "GBP 12.00" [ref=e310]
                          - cell "29/10/2026 14:14:43 IST" [ref=e311]
                          - cell "29/10/2026 14:14:53 IST" [ref=e312]
                          - cell "Sent For Execution" [ref=e313]:
                            - generic [ref=e314]: Sent For Execution
                          - cell "Not Required" [ref=e315]:
                            - generic [ref=e316]:
                              - img [ref=e317]
                              - generic [ref=e320]: Not Required
                          - cell "Perpetual Income & Growth Investment Trust PL" [ref=e321]
                          - cell "enova" [ref=e322]
                          - cell [ref=e323]
                        - row "PB195_1346_2822 GBP 13,680.00 29/10/2026 14:14:06 IST 30/10/2026 07:03:18 IST Sent For Execution Not Required Perpetual Income & Growth Investment Trust PL Data base INV-2026-000145" [ref=e324] [cursor=pointer]:
                          - cell "PB195_1346_2822" [ref=e325]
                          - cell "GBP 13,680.00" [ref=e326]
                          - cell "29/10/2026 14:14:06 IST" [ref=e327]
                          - cell "30/10/2026 07:03:18 IST" [ref=e328]
                          - cell "Sent For Execution" [ref=e329]:
                            - generic [ref=e330]: Sent For Execution
                          - cell "Not Required" [ref=e331]:
                            - generic [ref=e332]:
                              - img [ref=e333]
                              - generic [ref=e336]: Not Required
                          - cell "Perpetual Income & Growth Investment Trust PL" [ref=e337]
                          - cell "Data base" [ref=e338]
                          - cell "INV-2026-000145" [ref=e339]:
                            - generic [ref=e341]: INV-2026-000145
                        - row "BP195_3208_5885_2 GBP 432.00 29/10/2026 07:00:14 IST 29/10/2026 07:00:29 IST Sent For Execution Not Required Perpetual Income & Growth Investment Trust PL thar" [ref=e342] [cursor=pointer]:
                          - cell "BP195_3208_5885_2" [ref=e343]
                          - cell "GBP 432.00" [ref=e344]
                          - cell "29/10/2026 07:00:14 IST" [ref=e345]
                          - cell "29/10/2026 07:00:29 IST" [ref=e346]
                          - cell "Sent For Execution" [ref=e347]:
                            - generic [ref=e348]: Sent For Execution
                          - cell "Not Required" [ref=e349]:
                            - generic [ref=e350]:
                              - img [ref=e351]
                              - generic [ref=e354]: Not Required
                          - cell "Perpetual Income & Growth Investment Trust PL" [ref=e355]
                          - cell "thar" [ref=e356]
                          - cell [ref=e357]
                        - row "BP195_3208_5884_1 GBP 12.00 29/10/2026 07:00:13 IST 29/10/2026 07:00:22 IST Sent For Execution Not Required Perpetual Income & Growth Investment Trust PL enova" [ref=e358] [cursor=pointer]:
                          - cell "BP195_3208_5884_1" [ref=e359]
                          - cell "GBP 12.00" [ref=e360]
                          - cell "29/10/2026 07:00:13 IST" [ref=e361]
                          - cell "29/10/2026 07:00:22 IST" [ref=e362]
                          - cell "Sent For Execution" [ref=e363]:
                            - generic [ref=e364]: Sent For Execution
                          - cell "Not Required" [ref=e365]:
                            - generic [ref=e366]:
                              - img [ref=e367]
                              - generic [ref=e370]: Not Required
                          - cell "Perpetual Income & Growth Investment Trust PL" [ref=e371]
                          - cell "enova" [ref=e372]
                          - cell [ref=e373]
                        - row "BP195_3207_5901_1 GBP 12.00 28/10/2026 07:00:15 IST 28/10/2026 07:00:24 IST Sent For Execution Not Required Perpetual Income & Growth Investment Trust PL enova" [ref=e374] [cursor=pointer]:
                          - cell "BP195_3207_5901_1" [ref=e375]
                          - cell "GBP 12.00" [ref=e376]
                          - cell "28/10/2026 07:00:15 IST" [ref=e377]
                          - cell "28/10/2026 07:00:24 IST" [ref=e378]
                          - cell "Sent For Execution" [ref=e379]:
                            - generic [ref=e380]: Sent For Execution
                          - cell "Not Required" [ref=e381]:
                            - generic [ref=e382]:
                              - img [ref=e383]
                              - generic [ref=e386]: Not Required
                          - cell "Perpetual Income & Growth Investment Trust PL" [ref=e387]
                          - cell "enova" [ref=e388]
                          - cell [ref=e389]
                    - generic [ref=e390]:
                      - generic [ref=e392]: Showing 1 to 10 of 1690 payments
                      - generic [ref=e393]:
                        - generic [ref=e394]:
                          - generic [ref=e395]: "Show:"
                          - combobox [ref=e396] [cursor=pointer]:
                            - generic: "10"
                            - img [ref=e397]
                        - generic [ref=e399]:
                          - button [disabled]:
                            - img
                          - generic [ref=e400]: Page 1 of 169
                          - button [ref=e401] [cursor=pointer]:
                            - img
        - button "Open support chat" [ref=e402]:
          - img [ref=e403]
          - text: Help
  - region "Notifications (F8)":
    - list
```

# Test source

```ts
  1  | import { test, expect } from '../../utils/adminFixture.js';
  2  | import { BASE_URL, CLIENT } from '../../utils/config.js';
  3  | 
  4  | test.setTimeout(90_000);
  5  | 
  6  | test('shows duplicate payment warning dialog and allows proceeding anyway on single payment submit', async ({ page }) => {
  7  |   const uniqueRef = `E2E-DUP-${Date.now()}`;
  8  | 
  9  |   await page.goto(`${BASE_URL}/payments`);
  10 | 
> 11 |   await page.getByRole('button', { name: /Create Quick Payment/i }).click();
     |                                                                     ^ Error: locator.click: Test timeout of 90000ms exceeded.
  12 |   await page.getByRole('menuitem', { name: /Pay Someone/i }).click();
  13 | 
  14 |   const formDialog = page.getByRole('dialog', { name: /New single payment/i });
  15 |   await expect(formDialog).toBeVisible({ timeout: 30_000 });
  16 | 
  17 |   // 1. Pay from: Client, Currency, Debit account
  18 |   await formDialog.getByRole('combobox').filter({ hasText: 'Select client' }).click();
  19 |   await page.getByRole('option', { name: CLIENT }).click();
  20 | 
  21 |   await formDialog.getByRole('combobox').filter({ hasText: 'Select currency' }).click();
  22 |   await page.getByRole('option', { name: /GBP/i }).first().click();
  23 | 
  24 |   await formDialog.getByRole('combobox').filter({ hasText: /Select account/i }).click();
  25 |   await page.getByRole('option').first().click();
  26 | 
  27 |   // 2. Pay to: Beneficiary
  28 |   await formDialog.getByRole('combobox').filter({ hasText: 'Select beneficiary' }).click();
  29 |   await page.getByRole('option').first().click();
  30 | 
  31 |   // 3. Amount
  32 |   await formDialog.getByPlaceholder('0.00').fill('12.34');
  33 | 
  34 |   // 4. Payment details: Execution date, Purpose, Payment reference
  35 |   await formDialog.getByRole('button', { name: /Select execution date/i }).click();
  36 |   const enabledDay = page.getByRole('gridcell').filter({ hasNot: page.locator('[aria-disabled="true"]') }).first();
  37 |   await enabledDay.click();
  38 | 
  39 |   const purposeCombo = formDialog.getByRole('combobox').filter({ hasText: 'Select purpose' });
  40 |   if (await purposeCombo.isVisible().catch(() => false)) {
  41 |     await purposeCombo.click();
  42 |     await page.getByRole('option').first().click();
  43 |   } else {
  44 |     const purposeInput = formDialog.getByPlaceholder('Enter payment purpose...');
  45 |     if (await purposeInput.isVisible().catch(() => false)) {
  46 |       await purposeInput.fill('Invoice payment');
  47 |     }
  48 |   }
  49 | 
  50 |   await formDialog.getByPlaceholder('Shown to the beneficiary').fill(uniqueRef);
  51 | 
  52 |   // Proceed to Review step
  53 |   await formDialog.getByRole('button', { name: 'Review Payment' }).click();
  54 |   const reviewDialog = page.getByRole('dialog', { name: /Review Payment/i });
  55 |   await expect(reviewDialog).toBeVisible({ timeout: 15_000 });
  56 | 
  57 |   // Click Confirm & Submit and wait for check-duplicates endpoint
  58 |   const dupCheckPromise = page.waitForResponse(
  59 |     (res) => res.url().includes('/single-payments/check-duplicates') && res.request().method() === 'POST',
  60 |     { timeout: 20_000 }
  61 |   );
  62 | 
  63 |   await reviewDialog.getByRole('button', { name: 'Confirm & Submit' }).click();
  64 |   const dupCheckResponse = await dupCheckPromise;
  65 |   expect(dupCheckResponse.status()).toBe(200);
  66 | 
  67 |   const dupDialog = page.getByRole('dialog', { name: /Potential Duplicate Payment Detected/i });
  68 |   const successToast = page.getByText(/Single payment submitted for approval\./i);
  69 | 
  70 |   await expect(dupDialog.or(successToast)).toBeVisible({ timeout: 20_000 });
  71 | 
  72 |   if (await dupDialog.isVisible()) {
  73 |     await expect(dupDialog.getByRole('button', { name: 'Go Back / Cancel' })).toBeVisible();
  74 |     await dupDialog.getByRole('button', { name: 'Proceed Anyway' }).click();
  75 |     await expect(successToast).toBeVisible({ timeout: 20_000 });
  76 |   }
  77 | });
  78 | 
```