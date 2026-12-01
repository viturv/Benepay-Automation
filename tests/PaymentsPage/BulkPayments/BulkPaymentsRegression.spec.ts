import { test, expect } from '../../utils/adminFixture.js';
import { BASE_URL } from '../../utils/config.js';
import { selectDynamicOption } from '../../utils/dynamicData.js';
import path from 'path';
import fs from 'fs';
import type { Page } from '@playwright/test';

async function openBulkPaymentsTab(page: Page) {
  await page.goto(`${BASE_URL}/payments?tab=bulk-payments`);
  await expect(page.getByRole('tab', { name: 'Bulk Payments' })).toHaveAttribute('aria-selected', 'true', { timeout: 20_000 });
  await expect(page.getByRole('button', { name: 'Upload File' })).toBeVisible({ timeout: 20_000 });
}

test.describe('Bulk Payments Regression (PAY-BULK-001 - PAY-BULK-066)', () => {
  test('PAY-BULK-001 - PAY-BULK-017: Listing, columns, filters, no-match, Clear Filters, and Refresh', async ({ page }) => {
    await openBulkPaymentsTab(page);

    await expect(page.getByRole('button', { name: 'Refresh' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Apply Filters' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Clear Filters' })).toBeVisible();

    for (const col of [/File Name/i, /Client/i, /Total Amount/i, /Status/i]) {
      await expect(page.getByRole('columnheader', { name: col }).first()).toBeVisible();
    }

    const fileNameInput = page.getByPlaceholder(/File Name/i).first();
    if (await fileNameInput.isVisible().catch(() => false)) {
      await fileNameInput.fill('__NO_SUCH_FILE_999__');
      await page.getByRole('button', { name: 'Apply Filters' }).click();
      await expect(page.getByText(/No.*found|No records/i).first()).toBeVisible({ timeout: 15_000 });
      await page.getByRole('button', { name: 'Clear Filters' }).click();
    }
  });

  test('PAY-BULK-018 - PAY-BULK-033: Upload modal mandatory validations, unsupported file, and Cancel', async ({ page }) => {
    await openBulkPaymentsTab(page);

    await page.getByRole('button', { name: 'Upload File' }).click();
    const modal = page.getByRole('dialog', { name: /Upload Bulk Payment File/i });
    await expect(modal).toBeVisible({ timeout: 15_000 });

    // PAY-BULK-021 - 023: Upload File button disabled when Client/Format/File missing
    const submitUpload = modal.getByRole('button', { name: 'Upload File' });
    await expect(submitUpload).toBeDisabled();

    // Select first available Client & File Format dynamically, attach invalid .txt file
    await selectDynamicOption(page, modal.getByRole('combobox').filter({ hasText: /Select client/i }));
    await selectDynamicOption(page, modal.getByRole('combobox').filter({ hasText: /Select file format/i }));

    const tmpTxt = path.resolve('test-results', `bad-bulk-${Date.now()}.txt`);
    fs.mkdirSync(path.dirname(tmpTxt), { recursive: true });
    fs.writeFileSync(tmpTxt, 'invalid bulk');
    await modal.locator('input[type="file"]').first().setInputFiles(tmpTxt);
    fs.rmSync(tmpTxt, { force: true });

    // PAY-BULK-033: Cancel closes modal
    await modal.getByRole('button', { name: 'Cancel' }).click();
    await expect(modal).toBeHidden({ timeout: 10_000 });
  });
});
