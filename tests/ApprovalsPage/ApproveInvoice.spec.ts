import { test, expect } from '../utils/approverFixture.js';
import { BASE_URL } from '../utils/config.js';
import type { Page, Locator } from '@playwright/test';

test('approve invoice', async ({ page }) => {
  await page.goto(`${BASE_URL}/approvals`);

  await expect(
    page.getByRole('heading', { name: /Approval Management/i })
  ).toBeVisible({ timeout: 30_000 });

  const invoiceSection = getApprovalSection(page, /^Invoice(?:\s*\(\d+\))?$/i);

  const pendingInvoiceRow = invoiceSection
    .locator('tbody tr')
    .filter({ has: page.getByText(/Pending Approval/i) })
    .filter({ has: page.getByRole('button', { name: /^Approve$/i }) })
    .first();

  await expect(pendingInvoiceRow).toBeVisible({ timeout: 30_000 });

  await pendingInvoiceRow
    .getByRole('button', { name: /^Approve$/i })
    .click();

  const saveAndApproveBtn = page.getByRole('button', { name: /Save and Approve/i });
  const confirmBtn = page.getByRole('dialog').getByRole('button', { name: /Confirm Approval|Approve \d+ Item/i });
  await expect(confirmBtn.or(saveAndApproveBtn)).toBeVisible({ timeout: 15_000 });

  if (await saveAndApproveBtn.isVisible().catch(() => false)) {
    await saveAndApproveBtn.click();
    await expect(page.getByText(/approved|success/i).first()).toBeVisible({ timeout: 20_000 });
    return;
  }

  await confirmBtn.click();
  await expect(
    page.getByRole('tab', { name: /^Approved$/i }).or(page.getByText(/approved|success/i)).first()
  ).toBeVisible({ timeout: 20_000 });
});

function getApprovalSection(page: Page, sectionTitle: RegExp): Locator {
  return page
    .getByRole('heading', { name: sectionTitle })
    .locator('xpath=ancestor::div[contains(@class,"rounded-xl")][1]');
}