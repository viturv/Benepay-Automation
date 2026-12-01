import { test, expect } from '../../utils/adminFixture.js';
import { BASE_URL } from '../../utils/config.js';
import {
  chooseAvailableOption,
  openInvoiceFormWithAvailableData,
} from '../../utils/invoiceTestData.js';

test('Create invoice without line items shows validation', async ({ page }) => {
  test.setTimeout(120_000);
  await openInvoiceFormWithAvailableData(page, BASE_URL);

  await page
    .getByRole('textbox', { name: 'Supplier Invoice Number' })
    .fill(`INV-NO-LINES-${Date.now()}`);

  const lineItem = page.locator('table tbody tr').first();
  await lineItem.locator('input').nth(2).fill('100');

  const invoiceTypeCombobox = page
    .getByText('Invoice Type*', { exact: true })
    .locator('..')
    .getByRole('combobox');
  await chooseAvailableOption(page, invoiceTypeCombobox, /Credit Transfers/i);

  await page.getByRole('button', { name: 'Submit' }).first().click();
  await expect(
    page.getByText(/Please add at least one line item with a description\./i)
  ).toBeVisible({ timeout: 15_000 });
});
