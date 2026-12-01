import { test, expect } from "../../utils/adminFixture.js";
import { BASE_URL } from '../../utils/config.js';
import path from 'path';
import {
  openInvoiceFormWithAvailableData,
  selectUploadInvoiceClientAndCurrency,
} from '../../utils/invoiceTestData.js';

const filePath = path.resolve(
  'invoices',
  'NoSupplier',
  'NoSupplier.pdf'
);


test("reports when the OCR supplier is unavailable for the selected client", async ({ page }) => {
  test.setTimeout(120_000);
  const setup = await openInvoiceFormWithAvailableData(page, BASE_URL);

  await page.goto(`${BASE_URL}/invoices`);
  await page.getByRole("button", { name: "Upload New Invoice" }).click();
  await page.locator('input[type="file"]').setInputFiles(filePath);

  const invoiceNumber = page.locator('#invoiceNumber');
  await expect(invoiceNumber).toBeEnabled({ timeout: 90_000 });
  await selectUploadInvoiceClientAndCurrency(page, setup);
  await page
    .locator('text=VAT / Tax Amount (as read from invoice):')
    .locator('..')
    .getByRole('textbox')
    .fill('10.00');

  await page.getByRole("button", { name: "Submit" }).last().click();

  await expect(
    page.getByText(/Supplier ".*" not found for client ".*"\. Please add it to the system first\./)
  ).toBeVisible();
});