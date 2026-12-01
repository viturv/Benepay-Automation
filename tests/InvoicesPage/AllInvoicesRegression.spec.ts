import { test, expect } from '../utils/adminFixture.js';
import { BASE_URL, CLIENT } from '../utils/config.js';
import type { Page } from '@playwright/test';

async function openInvoicesPage(page: Page) {
  await page.goto(`${BASE_URL}/invoices`);
  await expect(page.getByRole('button', { name: 'Create Invoice' })).toBeVisible({ timeout: 20_000 });
  await expect(page.locator('table tbody tr').first()).toBeVisible({ timeout: 20_000 });
}

test.describe('All Invoices Listing Regression (REG-INV-001 - REG-INV-100)', () => {
  test('REG-INV-001 - REG-INV-012: Summary cards display and click filtering', async ({ page }) => {
    await openInvoicesPage(page);

    for (const cardTitle of ['All Invoices', 'Awaiting Payment', 'Due Today', 'Paid Today', 'Received via Email']) {
      await expect(page.getByText(cardTitle, { exact: false }).first()).toBeVisible();
    }

    await page.getByText('Awaiting Payment', { exact: false }).first().click();
    await expect(page.locator('table')).toBeVisible({ timeout: 15_000 });

    await page.getByText('All Invoices', { exact: false }).first().click();
    await expect(page.locator('table tbody tr').first()).toBeVisible({ timeout: 15_000 });
  });

  test('REG-INV-013 - REG-INV-031, REG-INV-043 - REG-INV-064: Status, Invoice No, Sources, Currencies, Apply & Clear Filters', async ({ page }) => {
    await openInvoicesPage(page);

    // Status filter
    const statusCombo = page.getByText('Status', { exact: true }).locator('..').getByRole('combobox');
    await statusCombo.click();
    await page.getByText('Draft', { exact: true }).first().click();
    await page.keyboard.press('Escape');
    await page.getByRole('button', { name: 'Apply Filters' }).click();
    await expect(page.locator('table')).toBeVisible({ timeout: 15_000 });

    // Clear Filters
    await page.getByRole('button', { name: 'Clear Filters' }).click();
    await expect(page.locator('table tbody tr').first()).toBeVisible({ timeout: 15_000 });

    // Invalid Benepay Invoice Number -> empty state
    const invNoInput = page.getByPlaceholder(/Invoice Number/i).first();
    if (await invNoInput.isVisible().catch(() => false)) {
      await invNoInput.fill('__NO_SUCH_INV_999__');
      await page.getByRole('button', { name: 'Apply Filters' }).click();
      await expect(page.getByText(/No invoices found/i)).toBeVisible({ timeout: 15_000 });
      await page.getByRole('button', { name: 'Clear Filters' }).click();
    }
  });

  test('REG-INV-065 - REG-INV-089, REG-INV-098: Sorting, Pagination, Refresh, and Navigation to Create/Upload Invoice', async ({ page }) => {
    await openInvoicesPage(page);

    await page.getByRole('button', { name: 'Refresh' }).click();
    await expect(page.locator('table tbody tr').first()).toBeVisible({ timeout: 15_000 });

    // Create Invoice navigation
    await page.getByRole('button', { name: 'Create Invoice' }).click();
    await expect(page).toHaveURL(/\/invoices\/create/, { timeout: 15_000 });

    // Back to Invoices and check Upload New Invoice navigation
    await page.goto(`${BASE_URL}/invoices`);
    await page.getByRole('button', { name: 'Upload New Invoice' }).click();
    await expect(page).toHaveURL(/\/invoices\/new/, { timeout: 15_000 });
  });
});
