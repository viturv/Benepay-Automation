import { test, expect } from '../utils/approverFixture.js';
import { BASE_URL } from '../utils/config.js';

test('approve supplier bank account', async ({ page }) => {
  await page.goto(`${BASE_URL}/approvals`);

  await expect(
    page.getByRole('heading', { name: /Approval Management/i })
  ).toBeVisible({ timeout: 30_000 });

  const heading = page.getByRole('heading', {
    name: /^Supplier Bank Account(?:\s*\(\d+\))?$/i,
  });
  await expect(heading).toBeVisible({ timeout: 15_000 });
  const trigger = heading.locator('xpath=ancestor::button[1]');
  const supplierBankAccountSection = heading.locator(
    'xpath=ancestor::div[contains(@class,"rounded-xl")][1]'
  );
  await trigger.click();

  const emptyState = supplierBankAccountSection.getByText(
    /^No supplier bank account requests found\.$/i
  );
  const rows = supplierBankAccountSection.locator('tbody tr');
  await expect(rows.first().or(emptyState)).toBeVisible({ timeout: 20_000 });
  if (await emptyState.isVisible()) return;

  const pendingBankAccountRow = supplierBankAccountSection
    .locator('tbody tr')
    .filter({ has: page.getByText(/Pending Approval/i) })
    .filter({ has: page.getByRole('checkbox') })
    .first();

  await expect(pendingBankAccountRow).toBeVisible({ timeout: 15_000 });

  await pendingBankAccountRow.getByRole('checkbox').check();

  const approveSelectedButton = page.getByRole('button', {
    name: /Approve Selected/i,
  });

  await expect(approveSelectedButton).toBeEnabled({ timeout: 15_000 });
  await approveSelectedButton.click();

  await page.getByRole('dialog').getByRole('button', { name: /Confirm Approval|Approve \d+ Item|Approve$/i }).click();

  await expect(page.getByRole('tab', { name: /^Approved$/i })).toBeVisible({ timeout: 30_000 });
});