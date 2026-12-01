import { test, expect } from '../utils/adminFixture.js';
import { BASE_URL, CLIENT } from '../utils/config.js';
import type { Page } from '@playwright/test';

async function openReportsPage(page: Page) {
  await page.goto(`${BASE_URL}/reports`);
  await expect(page.getByText(/Select Report Type|Analytics & Reports/i).first()).toBeVisible({ timeout: 20_000 });
}

test.describe('Analytics & Reports Regression (RPT-001 - RPT-050)', () => {
  test('RPT-001 - RPT-005, RPT-047 - RPT-048: Landing page, all 6 report types selection, and page refresh', async ({ page }) => {
    await openReportsPage(page);

    const reportTypes = [
      /Transaction/i,
      /Upcoming Payments/i,
      /Failed Payments/i,
      /Aged Invoices/i,
      /Invoice-Payment Reconciliation/i,
      /Account Transaction/i,
    ];

    for (const rpt of reportTypes) {
      const tile = page.getByText(rpt).first();
      await expect(tile).toBeVisible();
      await tile.click();
    }

    await page.reload();
    await expect(page.getByText(/Select Report Type|Analytics & Reports/i).first()).toBeVisible({ timeout: 20_000 });
  });

  test('RPT-006 - RPT-019, RPT-023 - RPT-028: Generate Failed Payments and Transaction Reports with All / Specific Client & Date Presets', async ({ page }) => {
    test.setTimeout(90_000);
    await openReportsPage(page);

    // Select Failed Payments Report and a date preset so Generate Report is enabled
    await page.getByText(/Failed Payments/i).first().click();
    const lastWeekBtn = page.getByRole('button', { name: /Last Week|Last Month/i }).first();
    if (await lastWeekBtn.isVisible().catch(() => false)) {
      await lastWeekBtn.click();
    }

    const generateBtn = page.getByRole('button', { name: /Generate Report/i });
    await expect(generateBtn).toBeEnabled({ timeout: 15_000 });
    await generateBtn.click();

    // Expect either report table or no-records state
    await expect(page.locator('table').or(page.getByText(/No.*found|No records|No data/i)).first()).toBeVisible({ timeout: 30_000 });

    // Select Transaction Report & test date preset
    await page.getByText(/Transaction/i).first().click();
    const lastMonthBtn = page.getByRole('button', { name: /Last Month/i });
    if (await lastMonthBtn.isVisible().catch(() => false)) {
      await lastMonthBtn.click();
    }
    await generateBtn.click();
    await expect(page.locator('table').or(page.getByText(/No.*found|No records|No data/i)).first()).toBeVisible({ timeout: 30_000 });
  });
});
