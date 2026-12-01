import { test, expect } from '../../../utils/adminFixture.js';
import { BASE_URL } from '../../../utils/config.js';
import { selectDynamicOption } from '../../../utils/dynamicData.js';
import ExcelJS from 'exceljs';

test('International XLSX selection accepts a valid XLSX file', async ({ page }) => {
  await page.goto(`${BASE_URL}/payments?tab=bulk-payments`);
  const bulkPaymentsTab = page.getByRole('tab', { name: 'Bulk Payments' });
  await expect(bulkPaymentsTab).toHaveAttribute('aria-selected', 'true', { timeout: 20_000 });

  await page.getByRole('button', { name: 'Upload File' }).click();
  const modal = page.getByRole('dialog', { name: /Upload Bulk Payment File/i });
  await expect(modal).toBeVisible();
  await selectDynamicOption(page, modal.getByRole('combobox').nth(0));
  await selectDynamicOption(
    page,
    modal.getByRole('combobox').nth(1),
    /^International XLSX\b/i
  );

  const fileInput = modal.locator('input[type="file"]');
  await expect(fileInput).toHaveAttribute('accept', '.xlsx');
  const fileName = `playwright-bulk-${Date.now()}.xlsx`;
  const workbook = new ExcelJS.Workbook();
  workbook.addWorksheet('Payments').addRow(['Payment Amount']);
  await fileInput.setInputFiles({
    name: fileName,
    mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    buffer: Buffer.from(await workbook.xlsx.writeBuffer()),
  });
  await expect
    .poll(() =>
      fileInput.evaluate((input) => (input as HTMLInputElement).files?.[0]?.name)
    )
    .toBe(fileName);
});
