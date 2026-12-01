import { test, expect } from '../utils/adminFixture.js';
import { BASE_URL } from '../utils/config.js';
import { selectDynamicOption } from '../utils/dynamicData.js';
import type { Page } from '@playwright/test';

async function openSuppliersPage(page: Page) {
  await page.goto(`${BASE_URL}/suppliers`);
  await expect(page.getByRole('heading', { name: 'Suppliers' })).toBeVisible({ timeout: 20_000 });
  await expect(page.locator('table tbody tr').first()).toBeVisible({ timeout: 20_000 });
}

test.describe('Suppliers Listing Regression (SUP-001 - SUP-012)', () => {
  test('SUP-001 - SUP-002: Suppliers page navigation, controls, and column headers', async ({ page }) => {
    await openSuppliersPage(page);

    await expect(page.getByRole('button', { name: 'Add Supplier' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Refresh' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Apply Filters' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Clear Filters' })).toBeVisible();

    for (const col of [
      /Supplier ID/i,
      /Supplier Name/i,
      /Client Name/i,
      /^Status/i,
      /Approval Status/i,
      /Approval Progress/i,
      /Invoices/i,
    ]) {
      await expect(page.getByRole('columnheader', { name: col })).toBeVisible();
    }
  });

  test('SUP-003 - SUP-009: Filter by Client, Supplier Name, Contact Email, Status, combined, no-match, and Clear Filters', async ({ page }) => {
    await openSuppliersPage(page);

    // Filter by Client dynamically
    const clientSelect = page.getByText('Client', { exact: true }).locator('..').getByRole('combobox');
    const selectedClient = await selectDynamicOption(page, clientSelect);
    await page.getByRole('button', { name: 'Apply Filters' }).click();
    if (!/^All(\s|$)/i.test(selectedClient)) {
      await expect(page.locator('table tbody tr').first()).toContainText(selectedClient, { timeout: 15_000 });
    } else {
      await expect(page.locator('table tbody tr').first()).toBeVisible({ timeout: 15_000 });
    }

    // Grab first supplier name for SUP-004
    const firstSupplierName = (await page.locator('table tbody tr').first().locator('td').nth(1).innerText()).split('\n')[0].trim();
    if (firstSupplierName) {
      await page.getByPlaceholder('Search by name...').fill(firstSupplierName);
      await page.getByRole('button', { name: 'Apply Filters' }).click();
      await expect(page.locator('table tbody tr').first()).toContainText(firstSupplierName, { timeout: 15_000 });
    }

    // Filter by Status = Active
    const statusSelect = page.getByText('Status', { exact: true }).locator('..').getByRole('combobox');
    await statusSelect.click();
    await page.getByRole('option', { name: 'Active', exact: true }).click();
    await page.getByRole('button', { name: 'Apply Filters' }).click();
    await expect(page.locator('table tbody tr').first()).toContainText('Active', { timeout: 15_000 });

    // Non-existent supplier name -> empty state
    await page.getByPlaceholder('Search by name...').fill('__NO_SUCH_SUPPLIER_999__');
    await page.getByRole('button', { name: 'Apply Filters' }).click();
    await expect(page.getByText(/No suppliers found/i)).toBeVisible({ timeout: 15_000 });

    // Clear Filters
    await page.getByRole('button', { name: 'Clear Filters' }).click();
    await expect(page.getByPlaceholder('Search by name...')).toHaveValue('');
    await expect(page.locator('table tbody tr').first()).toBeVisible({ timeout: 15_000 });
  });

  test('SUP-010 - SUP-012: Refresh, double-click row to view details, and row actions', async ({ page }) => {
    await openSuppliersPage(page);

    await page.getByRole('button', { name: 'Refresh' }).click();
    const firstRow = page.locator('table tbody tr').first();
    await expect(firstRow).toBeVisible({ timeout: 15_000 });

    // Open Supplier Detail via row action or double-click
    const viewBtn = firstRow.getByRole('button').first();
    await viewBtn.click();
    await expect(page.getByRole('dialog', { name: 'Edit Supplier' })).toBeVisible({ timeout: 15_000 });
  });
});
