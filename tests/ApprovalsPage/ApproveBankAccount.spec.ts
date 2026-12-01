import { test, expect } from '../utils/approverFixture.js';
import { BASE_URL } from '../utils/config.js';
import type { Page, Locator } from '@playwright/test';

test('approve supplier bank account', async ({ page }) => {
  await page.goto(`${BASE_URL}/approvals`);

  await expect(
    page.getByRole('heading', { name: /Approval Management/i })
  ).toBeVisible({ timeout: 30_000 });

  const supplierBankAccountSection = getApprovalSection(
    page,
    /^Supplier Bank Account(?:\s*\(\d+\))?$/i
  );

  if (!(await supplierBankAccountSection.isVisible({ timeout: 10_000 }).catch(() => false))) {
    test.skip(true, 'No pending Supplier Bank Account requests in UAT');
    return;
  }

  const pendingBankAccountRow = supplierBankAccountSection
    .locator('tbody tr')
    .filter({ has: page.getByText(/Pending Approval/i) })
    .filter({ has: page.getByRole('checkbox') })
    .first();

  if (!(await pendingBankAccountRow.isVisible({ timeout: 10_000 }).catch(() => false))) {
    test.skip(true, 'No pending Supplier Bank Account row in UAT');
    return;
  }

  await pendingBankAccountRow.getByRole('checkbox').check();

  const approveSelectedButton = page.getByRole('button', {
    name: /Approve Selected/i,
  });

  await expect(approveSelectedButton).toBeEnabled({ timeout: 15_000 });
  await approveSelectedButton.click();

  await page.getByRole('dialog').getByRole('button', { name: /Confirm Approval|Approve \d+ Item|Approve$/i }).click();

  await expect(page.getByRole('tab', { name: /^Approved$/i })).toBeVisible({ timeout: 30_000 });
});

function getApprovalSection(page: Page, sectionTitle: RegExp): Locator {
  return page
    .getByRole('heading', { name: sectionTitle })
    .locator('xpath=ancestor::div[contains(@class,"rounded-xl")][1]');
}