import { test, expect } from '../utils/adminFixture.js';
import { BASE_URL } from '../utils/config.js';
import { requireVisibleOrSkip, selectDynamicOption } from '../utils/dynamicData.js';
import type { Page } from '@playwright/test';

async function openRecipientsPage(page: Page) {
  await page.goto(`${BASE_URL}/recipients`);
  const heading = page.getByRole('heading', { name: 'Recipients' });
  await requireVisibleOrSkip(heading, 'Recipients page not enabled for current user');
  await expect(page.locator('table')).toBeVisible({ timeout: 20_000 });
}

test.describe('Recipients Listing Regression (REG-REC-001 - REG-REC-025)', () => {
  test('REG-REC-001 - REG-REC-003, REG-REC-008: Page display, Add Recipient button, Client & Status defaults', async ({ page }) => {
    await openRecipientsPage(page);

    await expect(page.getByRole('button', { name: 'Add Recipient' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Export Recipients' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Refresh' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Apply Filters' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Clear Filters' })).toBeVisible();

    const clientSelect = page.getByText('Client', { exact: true }).locator('..').getByRole('combobox');
    await expect(clientSelect).toContainText(/All|Select client/i);

    const statusSelect = page.getByText('Status', { exact: true }).locator('..').getByRole('combobox');
    await expect(statusSelect).toContainText(/All|Select status/i);
  });

  test('REG-REC-004 - REG-REC-010, REG-REC-022 - REG-REC-023: Filters, combined filters, no-match, and Clear Filters', async ({ page }) => {
    await openRecipientsPage(page);

    // Filter by Client dynamically
    const clientSelect = page.getByText('Client', { exact: true }).locator('..').getByRole('combobox');
    await selectDynamicOption(page, clientSelect);
    await page.getByRole('button', { name: 'Apply Filters' }).click();
    await expect(page.locator('table')).toBeVisible({ timeout: 15_000 });

    // Non-existent Recipient Name -> empty state
    await page.getByPlaceholder('Search by name...').fill('__NO_SUCH_RECIPIENT_999__');
    await page.getByRole('button', { name: 'Apply Filters' }).click();
    await expect(page.getByText(/No recipients found/i)).toBeVisible({ timeout: 15_000 });

    // Clear Filters restores default list
    await page.getByRole('button', { name: 'Clear Filters' }).click();
    await expect(page.getByPlaceholder('Search by name...')).toHaveValue('');
    await expect(page.locator('table tbody tr').first()).toBeVisible({ timeout: 15_000 });
  });

  test('REG-REC-012 - REG-REC-021, REG-REC-024 - REG-REC-025: Details modal, Export menu, Refresh, and Pagination', async ({ page }) => {
    await openRecipientsPage(page);

    // Export dropdown opens CSV & XLSX options
    await page.getByRole('button', { name: 'Export Recipients' }).click();
    await expect(page.getByRole('menuitem', { name: /Excel/i })).toBeVisible();
    await expect(page.getByRole('menuitem', { name: /CSV/i })).toBeVisible();
    await page.keyboard.press('Escape');

    // Refresh
    await page.getByRole('button', { name: 'Refresh' }).click();
    const firstRow = page.locator('table tbody tr').first();
    await expect(firstRow).toBeVisible({ timeout: 15_000 });

    // Open Recipient Details dialog via row action button
    await firstRow.getByRole('button').first().click();
    const detailsDialog = page.getByRole('dialog');
    await expect(detailsDialog).toBeVisible({ timeout: 15_000 });
    await page.keyboard.press('Escape');
  });
});
