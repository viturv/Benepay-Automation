import { test, expect } from '../../../utils/adminFixture.js';
import { BASE_URL } from '../../../utils/config.js';
import { selectDynamicOption } from '../../../utils/dynamicData.js';

test('bulk upload lists only supported international formats', async ({ page }) => {
  await page.goto(`${BASE_URL}/payments?tab=bulk-payments`);
  const bulkPaymentsTab = page.getByRole('tab', { name: 'Bulk Payments' });
  await expect(bulkPaymentsTab).toHaveAttribute('aria-selected', 'true', { timeout: 20_000 });

  await page.getByRole('button', { name: 'Upload File' }).click();
  const modal = page.getByRole('dialog', { name: /Upload Bulk Payment File/i });
  await expect(modal).toBeVisible();
  await selectDynamicOption(page, modal.getByRole('combobox').nth(0));

  const formatCombo = modal.getByRole('combobox').nth(1);
  await formatCombo.click();
  const csvOption = page.getByRole('option', { name: /^International CSV\b/i });
  const xlsxOption = page.getByRole('option', { name: /^International XLSX\b/i });
  await expect(page.getByRole('option')).toHaveCount(2);
  await expect(csvOption).toBeVisible();
  await expect(xlsxOption).toBeVisible();
  await expect(page.getByRole('option', { name: /ISO 20022|XML/i })).toHaveCount(0);

  await csvOption.click();
  const fileInput = modal.locator('input[type="file"]');
  await expect(fileInput).toHaveAttribute('accept', '.csv');

  await formatCombo.click();
  await page.getByRole('option', { name: /^International XLSX\b/i }).click();
  await expect(fileInput).toHaveAttribute('accept', '.xlsx');
});
