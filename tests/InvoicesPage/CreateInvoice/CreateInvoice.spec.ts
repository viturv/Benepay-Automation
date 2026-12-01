import { test, expect } from '../../utils/adminFixture.js';
import 'dotenv/config';
import { BASE_URL } from '../../utils/config.js';

test('CreatingInvoice', async ({ page }) => {
  const invoiceNumber = `INV-${Date.now()}`;
  await page.goto(BASE_URL + '/invoices');
  await page.getByRole('button', { name: 'Create Invoice' }).click();

  // Supplier Invoice Number - unique every run
  await page.getByRole('textbox', { name: 'Supplier Invoice Number' }).fill(invoiceNumber);

  // Invoice Type dropdown - scoped to label to avoid strict mode violation
  const invoiceTypeCombobox = page.getByText('Invoice Type*', { exact: true })
    .locator('..')
    .getByRole('combobox');
  await invoiceTypeCombobox.click();
  await page.getByRole('listbox').waitFor({ state: 'visible' });
  await page.getByRole('option', { name: 'Direct Debit' }).click();

  await page.getByText('Name*', { exact: true }).locator('..').getByRole('combobox').click();
  await page.getByRole('option', { name: 'HealthEquip Solutions Ltd' }).click();

  // Line item - Description
  await page.getByPlaceholder('Description...').fill('Test Item');
  await page.locator('tr').locator('input').nth(2).fill('100');

  await page.locator('input[value="1"]').fill('2');
  await page.getByRole('combobox').filter({ hasText: 'Select GL code' }).click();

  await page.getByRole('listbox').waitFor({ state: 'visible' });
  await page.getByRole('option', { name: '310 - Cost of Goods Sold' }).click();

  await page.getByRole('combobox').filter({ hasText: 'Select type' }).click();
  await page.getByRole('option', { name: 'ZERORATEDINPUT' }).click();

  // Submit
  await page.getByRole('button', { name: 'Submit' }).first().click();

  // Wait for success and refresh
  await page.getByRole('button', { name: 'Refresh' }).waitFor({ state: 'visible', timeout: 30_000 });
  await page.getByRole('button', { name: 'Refresh' }).click();
});