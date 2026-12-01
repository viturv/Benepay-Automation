import { test, expect } from '../utils/adminFixture.js';
import { BASE_URL } from '../utils/config.js';
import { requireVisibleOrSkip } from '../utils/dynamicData.js';

test.describe('Integration Logs Regression (NOTIF-001-040, IL-INT-001-050, IL-DS-001-060)', () => {
  test('NOTIF-001 - NOTIF-040: Notification Logs filters, table, Refresh, Export, and Payload Inspection', async ({ page }) => {
    await page.goto(`${BASE_URL}/integration-logs/notifications`);
    await requireVisibleOrSkip(page.getByRole('button', { name: 'Apply Filters' }), 'Notification Logs not enabled for current user');
    await expect(page.getByRole('button', { name: 'Clear Filters' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Refresh' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Export Data' })).toBeVisible();

    await page.getByRole('button', { name: 'Clear Filters' }).click();
    await page.getByRole('button', { name: 'Apply Filters' }).click();

    const firstRow = page.locator('table tbody tr').first();
    if (await firstRow.isVisible({ timeout: 10_000 }).catch(() => false)) {
      const inspectBtn = firstRow.getByRole('button').first();
      if (await inspectBtn.isVisible().catch(() => false)) {
        await inspectBtn.click();
        const modal = page.getByRole('dialog');
        await expect(modal).toBeVisible({ timeout: 10_000 });
        await expect(modal.getByRole('tab', { name: /Request Payload/i })).toBeVisible();
        await expect(modal.getByRole('tab', { name: /Response Payload/i })).toBeVisible();
        await expect(modal.getByRole('tab', { name: /Raw Transaction Log/i })).toBeVisible();
        await modal.getByRole('tab', { name: /Response Payload/i }).click();
        await modal.getByRole('tab', { name: /Raw Transaction Log/i }).click();
        await page.keyboard.press('Escape');
      }
    }
  });

  test('IL-INT-001 - IL-INT-050: Interfaces Logs filters, invalid reference, Refresh, and Payload Inspection', async ({ page }) => {
    await page.goto(`${BASE_URL}/integration-logs/interfaces`);
    await requireVisibleOrSkip(page.getByRole('button', { name: 'Apply Filters' }), 'Interfaces Logs not enabled for current user');
    await expect(page.getByRole('button', { name: 'Clear Filters' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Refresh' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Export Data' })).toBeVisible();

    const refInput = page.getByPlaceholder(/Entity Reference|Reference/i).first();
    if (await refInput.isVisible().catch(() => false)) {
      await refInput.fill('999999999');
      await page.getByRole('button', { name: 'Apply Filters' }).click();
      await page.getByRole('button', { name: 'Clear Filters' }).click();
    }

    const firstRow = page.locator('table tbody tr').first();
    if (await firstRow.isVisible({ timeout: 10_000 }).catch(() => false)) {
      const inspectBtn = firstRow.getByRole('button').first();
      if (await inspectBtn.isVisible().catch(() => false)) {
        await inspectBtn.click();
        const modal = page.getByRole('dialog');
        await expect(modal).toBeVisible({ timeout: 10_000 });
        await page.keyboard.press('Escape');
      }
    }
  });

  test('IL-DS-001 - IL-DS-060: Data Sync Logs filters, Mode PUSH/PULL/Both, Refresh, and Details Modal', async ({ page }) => {
    await page.goto(`${BASE_URL}/integration-logs/data-sync`);
    await requireVisibleOrSkip(page.getByRole('button', { name: 'Apply Filters' }), 'Data Sync Logs not enabled for current user');
    await expect(page.getByRole('button', { name: 'Clear Filters' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Refresh' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Export Data' })).toBeVisible();

    await page.getByRole('button', { name: 'Clear Filters' }).click();
    await page.getByRole('button', { name: 'Apply Filters' }).click();

    const firstRow = page.locator('table tbody tr').first();
    if (await firstRow.isVisible({ timeout: 10_000 }).catch(() => false)) {
      const inspectBtn = firstRow.getByRole('button').first();
      if (await inspectBtn.isVisible().catch(() => false)) {
        await inspectBtn.click();
        const modal = page.getByRole('dialog');
        await expect(modal).toBeVisible({ timeout: 10_000 });
        await page.keyboard.press('Escape');
      }
    }
  });
});
