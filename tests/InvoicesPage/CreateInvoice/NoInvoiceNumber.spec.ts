import { test, expect } from '../../utils/adminFixture.js';
import { BASE_URL } from '../../utils/config.js';
import {
  chooseAvailableOption,
  openInvoiceFormWithAvailableData,
} from '../../utils/invoiceTestData.js';

test('Create invoice without supplier invoice number shows validation', async ({ page }) => {
  test.setTimeout(120_000);
  await openInvoiceFormWithAvailableData(page, BASE_URL);

  const invoiceTypeCombobox = page
    .getByText('Invoice Type*', { exact: true })
    .locator('..')
    .getByRole('combobox');
  await chooseAvailableOption(page, invoiceTypeCombobox, /Credit Transfers/i);

  const lineItem = page.locator('table tbody tr').first();
  await lineItem.locator('input').nth(2).fill('100');

  await page.getByRole('button', { name: 'Submit' }).first().click();
  await expect(page.getByText(/Please enter a supplier invoice number/i)).toBeVisible({
    timeout: 15_000,
  });
});
