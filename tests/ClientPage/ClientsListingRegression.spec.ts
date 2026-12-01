import { test, expect, type Page } from '@playwright/test';
import { test as adminTest } from '../utils/adminFixture.js';
import { BASE_URL, CLIENT } from '../utils/config.js';

async function openClientsPage(page: Page) {
  await page.goto(`${BASE_URL}/client-debtors`);
  await expect(page.getByRole('heading', { name: 'Clients' })).toBeVisible({ timeout: 20_000 });
  await expect(page.locator('table tbody tr').first()).toBeVisible({ timeout: 20_000 });
}

adminTest.describe('Clients Listing Regression (TC-001 - TC-045, TC-114, TC-119)', () => {
  adminTest('TC-001 - TC-003, TC-114: Page navigation, heading, column headers and row alignment', async ({ page }) => {
    await openClientsPage(page);

    await expect(page.getByRole('heading', { name: 'Clients' })).toBeVisible();
    await expect(page.getByRole('columnheader', { name: /Client Name/i })).toBeVisible();
    await expect(page.getByRole('columnheader', { name: /Status/i })).toBeVisible();
    await expect(page.getByRole('columnheader', { name: /Accounts/i })).toBeVisible();
    await expect(page.getByRole('columnheader', { name: /Contact/i })).toBeVisible();
    await expect(page.getByRole('columnheader', { name: /Actions/i })).toBeVisible();

    const firstRowBox = await page.locator('table tbody tr').first().boundingBox();
    expect(firstRowBox).not.toBeNull();
    expect(firstRowBox!.height).toBeGreaterThan(20);
  });

  adminTest('TC-004 - TC-007: Client Name filter default, valid selection, and reset to All', async ({ page }) => {
    await openClientsPage(page);

    const clientSelect = page.getByText('Client Name', { exact: true }).locator('..').getByRole('combobox');
    await expect(clientSelect).toBeVisible();
    await expect(clientSelect).toContainText(/All|Select client/i);

    await clientSelect.click();
    await page.getByRole('option', { name: CLIENT }).click();
    await page.getByRole('button', { name: 'Apply Filters' }).click();

    await expect(page.locator('table tbody tr')).toHaveCount(1, { timeout: 15_000 });
    await expect(page.locator('table tbody tr').first()).toContainText(CLIENT);

    // Search non-matching client in dropdown
    await page.getByRole('button', { name: 'Clear Filters' }).click();
    await clientSelect.click();
    const searchInput = page.getByPlaceholder('Search clients...');
    if (await searchInput.isVisible().catch(() => false)) {
      await searchInput.fill('__NO_SUCH_CLIENT_999__');
      await expect(page.getByText('No clients found.')).toBeVisible();
      await page.keyboard.press('Escape');
    }
  });

  adminTest('TC-008 - TC-012: Contact Email filter placeholder, valid, partial, invalid, and spaces', async ({ page }) => {
    await openClientsPage(page);

    const emailInput = page.getByPlaceholder('Search by contact email...');
    await expect(emailInput).toBeVisible();

    // Grab an existing contact email from first row (skip if "--" or "- -")
    const firstEmailCell = (await page.locator('table tbody tr').first().locator('td').nth(3).innerText()).trim();
    if (firstEmailCell && firstEmailCell.includes('@')) {
      await emailInput.fill(firstEmailCell);
      await page.getByRole('button', { name: 'Apply Filters' }).click();
      await expect(page.locator('table tbody tr').first()).toContainText(firstEmailCell, { timeout: 15_000 });

      // Partial email
      const partial = firstEmailCell.split('@')[0];
      await emailInput.fill(partial);
      await page.getByRole('button', { name: 'Apply Filters' }).click();
      await expect(page.locator('table tbody tr').first()).toContainText(partial, { timeout: 15_000 });

      // Spaces handling
      await emailInput.fill(`  ${partial}  `);
      await page.getByRole('button', { name: 'Apply Filters' }).click();
      await expect(page.locator('table tbody')).toBeVisible();
    }

    // Invalid email -> No clients found
    await emailInput.fill('nonexistent_email_xyz_999@invalid.test');
    await page.getByRole('button', { name: 'Apply Filters' }).click();
    await expect(page.getByText('No clients found')).toBeVisible({ timeout: 15_000 });
  });

  adminTest('TC-013 - TC-016: Status filter default, Active, Inactive, and All', async ({ page }) => {
    await openClientsPage(page);

    const statusSelect = page.getByText('Status', { exact: true }).locator('..').getByRole('combobox');
    await expect(statusSelect).toBeVisible();
    await expect(statusSelect).toContainText(/All|Select status/i);

    await statusSelect.click();
    await page.getByRole('option', { name: 'Active', exact: true }).click();
    await page.getByRole('button', { name: 'Apply Filters' }).click();
    await expect(page.locator('table tbody tr').first()).toContainText('Active', { timeout: 15_000 });

    await statusSelect.click();
    await page.getByRole('option', { name: 'Inactive', exact: true }).click();
    await page.getByRole('button', { name: 'Apply Filters' }).click();

    const emptyRow = page.getByText('No clients found');
    const firstInactive = page.locator('table tbody tr').first();
    await expect(emptyRow.or(firstInactive)).toBeVisible({ timeout: 15_000 });
  });

  adminTest('TC-017 - TC-022: Apply multiple filters and Clear Filters behavior', async ({ page }) => {
    await openClientsPage(page);

    const clientSelect = page.getByText('Client Name', { exact: true }).locator('..').getByRole('combobox');
    const statusSelect = page.getByText('Status', { exact: true }).locator('..').getByRole('combobox');

    // Clear when no filters applied
    await page.getByRole('button', { name: 'Clear Filters' }).click();
    await expect(page.locator('table tbody tr').first()).toBeVisible();

    // Apply multiple filters
    await clientSelect.click();
    await page.getByRole('option', { name: CLIENT }).click();
    await statusSelect.click();
    await page.getByRole('option', { name: 'Active', exact: true }).click();
    await page.getByRole('button', { name: 'Apply Filters' }).click();

    await expect(page.locator('table tbody tr')).toHaveCount(1, { timeout: 15_000 });
    await expect(page.locator('table tbody tr').first()).toContainText(CLIENT);

    // Clear Filters resets fields & pagination
    await page.getByRole('button', { name: 'Clear Filters' }).click();
    await expect(clientSelect).toContainText(/All|Select client/i, { timeout: 15_000 });
    await expect(statusSelect).toContainText(/All|Select status/i);
  });

  adminTest('TC-023 - TC-035: Sorting by Client Name, Status, Contact and Refresh', async ({ page }) => {
    await openClientsPage(page);

    const clientHeader = page.getByRole('columnheader', { name: /Client Name/i });
    await clientHeader.click();
    await expect(clientHeader).toContainText('▲');
    await clientHeader.click();
    await expect(clientHeader).toContainText('▼');

    const statusHeader = page.getByRole('columnheader', { name: /Status/i });
    await statusHeader.click();
    await expect(statusHeader).toContainText('▲');
    await statusHeader.click();
    await expect(statusHeader).toContainText('▼');

    const contactHeader = page.getByRole('columnheader', { name: /Contact/i });
    await contactHeader.click();
    await expect(contactHeader).toContainText('▲');
    await contactHeader.click();
    await expect(contactHeader).toContainText('▼');

    await page.getByRole('button', { name: 'Refresh' }).click();
    await expect(page.locator('table tbody tr').first()).toBeVisible({ timeout: 15_000 });
  });

  adminTest('TC-036 - TC-045, TC-119: Pagination info, page size, Next/Previous and browser refresh', async ({ page }) => {
    await openClientsPage(page);

    await expect(page.getByText(/Showing \d+ to \d+ of \d+ clients/i)).toBeVisible();
    await expect(page.getByText(/Page 1 of \d+/i)).toBeVisible();

    // Change page size to 5 to ensure multi-page navigation if >5 clients exist
    const pageSizeTrigger = page.locator('div').filter({ hasText: /^Show:/ }).getByRole('combobox');
    await pageSizeTrigger.click();
    await page.getByRole('option', { name: '5', exact: true }).click();
    await expect(page.locator('table tbody tr')).toHaveCount(5, { timeout: 15_000 });

    // Navigate Next & Previous if multiple pages exist
    const pageInfo = await page.getByText(/Page 1 of (\d+)/i).innerText();
    const totalPages = Number(pageInfo.match(/of (\d+)/i)?.[1] ?? '1');

    if (totalPages > 1) {
      const paginationArea = page.getByText(/Page \d+ of \d+/i).locator('..');
      const prevBtn = paginationArea.getByRole('button').first();
      const nextBtn = paginationArea.getByRole('button').last();

      await expect(prevBtn).toBeDisabled();
      await nextBtn.click();
      await expect(page.getByText(/Page 2 of \d+/i)).toBeVisible({ timeout: 15_000 });
      await expect(prevBtn).toBeEnabled();

      await prevBtn.click();
      await expect(page.getByText(/Page 1 of \d+/i)).toBeVisible({ timeout: 15_000 });
    }

    // TC-119: Browser refresh
    await page.reload();
    await expect(page.getByRole('heading', { name: 'Clients' })).toBeVisible({ timeout: 20_000 });
    await expect(page.locator('table tbody tr').first()).toBeVisible({ timeout: 20_000 });
  });
});
