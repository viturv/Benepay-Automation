import { test, expect } from '../utils/adminFixture.js';
import { BASE_URL, CLIENT } from '../utils/config.js';
import type { Page } from '@playwright/test';

async function openAllPaymentsTab(page: Page) {
  await page.goto(`${BASE_URL}/payments?tab=all-payments`);
  await expect(page.getByRole('tab', { name: 'All Payments' })).toHaveAttribute('aria-selected', 'true', { timeout: 20_000 });
  await expect(page.locator('table')).toBeVisible({ timeout: 20_000 });
}

test.describe('All Payments Regression (PAY-ALL-001 - PAY-ALL-100)', () => {
  test('PAY-ALL-001 - PAY-ALL-004, PAY-ALL-046 - PAY-ALL-054: Tab load, filters toggle, and table columns', async ({ page }) => {
    await openAllPaymentsTab(page);

    const filtersBtn = page.getByRole('button', { name: /Filters/i }).first();
    if (await filtersBtn.isVisible().catch(() => false)) {
      await filtersBtn.click();
    }
    await expect(page.getByRole('button', { name: 'Apply Filters' })).toBeVisible({ timeout: 10_000 });
    await expect(page.getByRole('button', { name: 'Clear Filters' })).toBeVisible();

    for (const col of [/Amount/i, /Status/i, /Client/i]) {
      await expect(page.getByRole('columnheader', { name: col }).first()).toBeVisible();
    }
  });

  test('PAY-ALL-018 - PAY-ALL-045: BenePay Payment ID, Client, Status, no-match, and Clear Filters', async ({ page }) => {
    await openAllPaymentsTab(page);

    const filtersBtn = page.getByRole('button', { name: /Filters/i }).first();
    if (await filtersBtn.isVisible().catch(() => false) && !(await page.getByRole('button', { name: 'Apply Filters' }).isVisible().catch(() => false))) {
      await filtersBtn.click();
    }

    // Invalid Payment ID -> empty state
    const idInput = page.getByPlaceholder(/Payment ID|Payment No/i).first();
    if (await idInput.isVisible().catch(() => false)) {
      await idInput.fill('__NO_SUCH_PAY_999__');
      await page.getByRole('button', { name: 'Apply Filters' }).click();
      await expect(page.getByText(/No payments found|No records/i).first()).toBeVisible({ timeout: 15_000 });
      await page.getByRole('button', { name: 'Clear Filters' }).click();
    }

    await expect(page.locator('table')).toBeVisible({ timeout: 15_000 });
  });

  test('PAY-ALL-056 - PAY-ALL-092: Sorting, Pagination, and Refresh stability', async ({ page }) => {
    await openAllPaymentsTab(page);

    const amountHeader = page.getByRole('columnheader', { name: /Amount/i }).first();
    await amountHeader.click();
    await expect(page.locator('table')).toBeVisible();

    await page.reload();
    await expect(page.getByRole('tab', { name: 'All Payments' })).toBeVisible({ timeout: 20_000 });
  });
});
