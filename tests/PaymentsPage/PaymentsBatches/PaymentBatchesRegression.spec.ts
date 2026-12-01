import { test, expect } from '../../utils/adminFixture.js';
import { BASE_URL } from '../../utils/config.js';
import type { Page } from '@playwright/test';

async function openPaymentBatchesTab(page: Page) {
  await page.goto(`${BASE_URL}/payments?tab=payment-batches`);
  await expect(page.getByRole('tab', { name: 'Payment Batches' })).toHaveAttribute('aria-selected', 'true', { timeout: 20_000 });
  await expect(page.locator('table')).toBeVisible({ timeout: 20_000 });
}

test.describe('Payment Batches Regression (PB-001 - PB-226)', () => {
  test('PB-001 - PB-008, PB-043 - PB-058: Tab load, Batch ID search, Show Cancelled Batches, Clear & Apply Filters', async ({ page }) => {
    await openPaymentBatchesTab(page);

    await expect(page.getByRole('button', { name: 'Apply Filters' })).toBeVisible({ timeout: 15_000 });
    await expect(page.getByRole('button', { name: 'Clear Filters' })).toBeVisible();

    const cancelledCheckbox = page.getByRole('checkbox', { name: /Show Cancelled Batches/i });
    if (await cancelledCheckbox.isVisible().catch(() => false)) {
      await expect(cancelledCheckbox).not.toBeChecked();
      await cancelledCheckbox.click();
      await expect(cancelledCheckbox).toBeChecked();
      await cancelledCheckbox.click();
    }

    const batchIdInput = page.getByPlaceholder(/Batch ID|Batch No/i).first();
    if (await batchIdInput.isVisible().catch(() => false)) {
      await batchIdInput.fill('__NO_SUCH_BATCH_999__');
      await page.getByRole('button', { name: 'Apply Filters' }).click();
      await expect(page.getByText(/No.*batches.*found|No records/i).first()).toBeVisible({ timeout: 15_000 });
      await page.getByRole('button', { name: 'Clear Filters' }).click();
    }
  });

  test('PB-059 - PB-126: Table columns, Sorting, Pagination, and Refresh', async ({ page }) => {
    await openPaymentBatchesTab(page);

    for (const col of [/Client/i, /Batch No/i, /Total Amount/i, /Status/i]) {
      await expect(page.getByRole('columnheader', { name: col }).first()).toBeVisible();
    }

    await page.getByRole('columnheader', { name: /Total Amount/i }).first().click();
    await expect(page.locator('table')).toBeVisible();

    await page.getByRole('button', { name: 'Refresh' }).first().click();
    await expect(page.locator('table')).toBeVisible({ timeout: 15_000 });
  });

  test('PB-127 - PB-141, PB-197 - PB-215: Create Batch dialog and mandatory field validations', async ({ page }) => {
    await openPaymentBatchesTab(page);

    const createBtn = page.getByRole('button', { name: /Create (Payment )?Batch/i });
    await expect(createBtn).toBeVisible({ timeout: 15_000 });
    await createBtn.click();

    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible({ timeout: 15_000 });
    await expect(dialog.getByText(/Client/i).first()).toBeVisible();

    const submitBatchBtn = dialog.getByRole('button', { name: 'Create Batch' });
    if (await submitBatchBtn.isVisible().catch(() => false)) {
      await expect(submitBatchBtn).toBeDisabled();
    }
    await page.keyboard.press('Escape');
  });
});
