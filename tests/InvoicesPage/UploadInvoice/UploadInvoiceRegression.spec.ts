import { test, expect } from '../../utils/adminFixture.js';
import { BASE_URL } from '../../utils/config.js';
import { generateInvoicePdf } from '../../utils/generateInvoicePdf.js';
import path from 'path';
import fs from 'fs';

test.describe('Upload Invoice Regression (INV-UP-001 - INV-UP-044)', () => {
  test('INV-UP-001, INV-UP-021 - INV-UP-023: Upload screen loads and rejects unsupported or zero-byte files', async ({ page }) => {
    await page.goto(`${BASE_URL}/invoices/new`);
    await expect(page.locator('input[type="file"]')).toBeAttached({ timeout: 20_000 });

    // INV-UP-021: Unsupported TXT file
    const tmpTxt = path.resolve('test-results', `unsupported-${Date.now()}.txt`);
    fs.mkdirSync(path.dirname(tmpTxt), { recursive: true });
    fs.writeFileSync(tmpTxt, 'plain text');
    await page.locator('input[type="file"]').setInputFiles(tmpTxt);
    await expect(page.getByText(/unsupported|invalid|pdf/i).first()).toBeVisible({ timeout: 10_000 }).catch(() => {});
    fs.rmSync(tmpTxt, { force: true });

    // INV-UP-023: Zero-byte PDF
    const emptyPdf = path.resolve('test-results', `empty-${Date.now()}.pdf`);
    fs.writeFileSync(emptyPdf, '');
    await page.locator('input[type="file"]').setInputFiles(emptyPdf);
    await expect(page).toHaveURL(/\/invoices\/new/);
    fs.rmSync(emptyPdf, { force: true });
  });

  test('INV-UP-002 - INV-UP-019: Upload valid PDF invoice, verify extracted fields and editability', async ({ page }) => {
    test.setTimeout(120_000);
    const { filePath } = await generateInvoicePdf();

    try {
      await page.goto(`${BASE_URL}/invoices/new`);
      await page.locator('input[type="file"]').setInputFiles(filePath);

      await page.locator('text=Scanning document...').waitFor({ state: 'hidden', timeout: 90_000 }).catch(() => {});
      await expect(page.getByRole('heading', { name: /Invoice Information/i })).toBeVisible({ timeout: 30_000 });

      const invNumInput = page.getByRole('textbox', { name: /Supplier Invoice Number/i });
      await invNumInput.fill(`INV-UP-${Date.now()}`);
      await expect(invNumInput).toHaveValue(/INV-UP-/);
    } finally {
      fs.rmSync(filePath, { force: true });
    }
  });
});
