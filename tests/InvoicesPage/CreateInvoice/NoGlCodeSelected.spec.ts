import { test, expect } from '../../utils/adminFixture.js';
import { BASE_URL } from '../../utils/config.js';
import {
  chooseAvailableOption,
  openInvoiceFormWithAvailableData,
} from '../../utils/invoiceTestData.js';

test('Creating invoice without a GL code shows validation', async ({ page }) => {
  test.setTimeout(120_000);
  await openInvoiceFormWithAvailableData(page, BASE_URL);

  await page
    .getByRole('textbox', { name: 'Supplier Invoice Number' })
    .fill(`INV-NO-GL-${Date.now()}`);

  const invoiceTypeCombobox = page
    .getByText('Invoice Type*', { exact: true })
    .locator('..')
    .getByRole('combobox');
  await chooseAvailableOption(page, invoiceTypeCombobox, /Credit Transfers/i);

  await page.getByPlaceholder('Description...').fill('Test Item');
  const lineItem = page.locator('table tbody tr').first();
  await lineItem.locator('input').nth(2).fill('100');
  await lineItem.locator('input').nth(1).fill('2');
  await lineItem.getByRole('combobox').first().getByRole('button').click();
  await chooseAvailableOption(
    page,
    page.getByRole('combobox').filter({ hasText: 'Select type' })
  );

  await page.getByRole('button', { name: 'Submit' }).first().click();
  await expect(
    page.getByText(/Please select a GL Code for each line item/i)
  ).toBeVisible({ timeout: 15_000 });
});
