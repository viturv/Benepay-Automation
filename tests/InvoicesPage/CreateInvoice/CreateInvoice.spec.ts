import { test, expect } from '../../utils/adminFixture.js';
import 'dotenv/config';
import { BASE_URL } from '../../utils/config.js';
import {
  chooseAvailableOption,
  openInvoiceFormWithAvailableData,
} from '../../utils/invoiceTestData.js';

test('CreatingInvoice', async ({ page }) => {
  test.setTimeout(120_000);
  await openInvoiceFormWithAvailableData(page, BASE_URL);

  const invoiceNumber = `INV-${Date.now()}`;
  // Supplier Invoice Number - unique every run
  await page.getByRole('textbox', { name: 'Supplier Invoice Number' }).fill(invoiceNumber);

  // Invoice Type dropdown - scoped to label to avoid strict mode violation
  const invoiceTypeCombobox = page.getByText('Invoice Type*', { exact: true })
    .locator('..')
    .getByRole('combobox');
  await chooseAvailableOption(page, invoiceTypeCombobox, /Direct Debit/i);

  // Line item - Description
  await page.getByPlaceholder('Description...').fill('Test Item');
  const lineItem = page.locator('table tbody tr').first();
  await lineItem.locator('input').nth(2).fill('100');

  await lineItem.locator('input').nth(1).fill('2');
  await chooseAvailableOption(
    page,
    page.getByRole('combobox').filter({ hasText: 'Select GL code' })
  );
  await chooseAvailableOption(page, page.getByRole('combobox').filter({ hasText: 'Select type' }));

  const createInvoiceResponse = page.waitForResponse(
    (response) =>
      response.url().includes('/invoices') &&
      response.request().method() === 'POST'
  );
  await page.getByRole('button', { name: 'Submit' }).first().click();
  const response = await createInvoiceResponse;
  expect(response.ok(), `Invoice creation returned HTTP ${response.status()}`).toBeTruthy();
});
