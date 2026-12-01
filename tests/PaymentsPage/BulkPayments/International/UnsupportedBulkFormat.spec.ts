import { test, expect } from '../../../utils/adminFixture.js';
import { BASE_URL } from '../../../utils/config.js';
import { selectDynamicOption } from '../../../utils/dynamicData.js';
import path from 'node:path';

test('International CSV rejects an unsupported XML file extension', async ({ page }) => {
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
    /^International CSV\b/i
  );

  const fileInput = modal.locator('input[type="file"]');
  await expect(fileInput).toHaveAttribute('accept', '.csv');
  await fileInput.setInputFiles(path.resolve('BulkFile', 'BulkFile.xml'));

  await expect(
    page.getByText('Invalid file format. Please upload a CSV file for International CSV.', {
      exact: true,
    })
  ).toBeVisible();
  await expect
    .poll(() =>
      fileInput.evaluate((input) => (input as HTMLInputElement).files?.length ?? 0)
    )
    .toBe(0);
});
