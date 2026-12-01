import { test, expect } from '../../utils/adminFixture.js';
import path from 'path';
import fs from 'fs';
import 'dotenv/config';
import { BASE_URL } from '../../utils/config.js';
import {
  openInvoiceFormWithAvailableData,
  selectUploadInvoiceClientAndCurrency,
  selectUploadInvoiceSupplier,
} from '../../utils/invoiceTestData.js';

const filePath = path.resolve('invoices', 'NoLineItems', 'NoLineItems.pdf');

if (!fs.existsSync(filePath)) {
  throw new Error(`Invoice PDF not found: ${filePath}`);
}

test.describe('Invoices', () => {
  test.setTimeout(120_000);

  test('Invoice Without Line Items', async ({ page }) => {
    const setup = await openInvoiceFormWithAvailableData(page, BASE_URL);
    await page.goto(`${BASE_URL}/invoices`);

    await page.getByRole('button', { name: 'Upload New Invoice' }).click();

    await page.locator('input[type="file"]').setInputFiles(filePath);

    const invoiceNumber = page.locator('#invoiceNumber');
    await expect(invoiceNumber).toBeEnabled({ timeout: 90_000 });
    await selectUploadInvoiceClientAndCurrency(page, setup);
    await selectUploadInvoiceSupplier(page, setup);
    await invoiceNumber.fill(`INV-${Date.now()}`);
    await page
      .locator('text=VAT / Tax Amount (as read from invoice):')
      .locator('..')
      .getByRole('textbox')
      .fill('10.00');

    const submitButton = page.getByRole('button', { name: 'Submit' }).last();

    await expect(submitButton).toBeEnabled({ timeout: 15_000 });

    await submitButton.click();

    await expect(
      page.getByText(/At least one line item is required/i)
    ).toBeVisible({
      timeout: 15_000,
    });
  });
});