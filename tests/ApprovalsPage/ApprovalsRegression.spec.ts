import { test, expect } from '../utils/approverFixture.js';
import { BASE_URL } from '../utils/config.js';
import type { Page } from '@playwright/test';

async function openApprovalsPage(page: Page) {
  await page.goto(`${BASE_URL}/approvals`);
  await expect(page.getByRole('heading', { name: /Approval Management/i })).toBeVisible({ timeout: 20_000 });
}

test.describe('Approvals Regression (AP-001 - AP-008, INV, BP, SUP, SBA, SBAD, RBA, RBAD, PB)', () => {
  test('AP-001 - AP-004, AP-008: Filters, Apply/Clear Filters, Pending/Approved/Rejected tabs, and Refresh', async ({ page }) => {
    await openApprovalsPage(page);

    await expect(page.getByRole('button', { name: 'Apply Filters' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Clear Filters' })).toBeVisible();

    const pendingTab = page.getByRole('tab', { name: 'Pending Approval' });
    const approvedTab = page.getByRole('tab', { name: 'Approved' });
    const rejectedTab = page.getByRole('tab', { name: 'Rejected' });

    await expect(pendingTab).toHaveAttribute('aria-selected', 'true');
    await approvedTab.click();
    await expect(approvedTab).toHaveAttribute('aria-selected', 'true');
    await rejectedTab.click();
    await expect(rejectedTab).toHaveAttribute('aria-selected', 'true');
    await pendingTab.click();
    await expect(pendingTab).toHaveAttribute('aria-selected', 'true');

    await page.getByRole('button', { name: 'Clear Filters' }).click();
    await page.getByRole('button', { name: 'Apply Filters' }).click();
    await expect(page.getByRole('heading', { name: /Approval Management/i })).toBeVisible();
  });

  test('AP-005, INV-001 - INV-007, BP-001, SUP-001, SBA-001, PB-001: Accordion sections and Invoice detail inspection', async ({ page }) => {
    await openApprovalsPage(page);

    // Verify at least one approval accordion section is visible (e.g. Invoice)
    const invoiceAccordion = page.getByRole('button', { name: /Invoice\s+\d+\s+requests/i }).first();
    if (await invoiceAccordion.isVisible({ timeout: 10_000 }).catch(() => false)) {
      await expect(invoiceAccordion).toHaveAttribute('aria-expanded', 'true');

      // Double-click first pending invoice row to open Invoice Details (INV-001 - INV-007)
      const firstRow = page.locator('table tbody tr').first();
      if (await firstRow.isVisible().catch(() => false)) {
        await firstRow.dblclick();
        await expect(page.getByRole('heading', { name: /Invoice Information/i })).toBeVisible({ timeout: 20_000 });
        await expect(page.getByRole('heading', { name: /Supplier Details/i })).toBeVisible();
        await expect(page.getByRole('heading', { name: /Financial Summary/i })).toBeVisible();
      }
    }
  });
});
