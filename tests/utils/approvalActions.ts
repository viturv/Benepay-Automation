import { expect, type Locator, type Page } from '@playwright/test';
import { BASE_URL } from './config.js';

export async function approvePendingInvoice(page: Page): Promise<void> {
  await approvePendingApprovalSection(page, /^Invoice(?:\s*\(\d+\))?$/i);
}

export async function approvePendingSupplier(page: Page): Promise<void> {
  await approvePendingApprovalSection(page, /^Supplier(?:\s*\(\d+\))?$/i);
}

export async function approvePendingSupplierBankAccount(page: Page): Promise<void> {
  await approvePendingApprovalSection(page, /^Supplier Bank Account(?:\s*\(\d+\))?$/i);
}

export async function approvePendingPaymentBatch(page: Page): Promise<void> {
  await approvePendingApprovalSection(page, /^Payment Batch(?:\s*\(\d+\))?$/i);
}

export async function approvePendingBulkPayment(page: Page): Promise<void> {
  await approvePendingApprovalSection(page, /^Bulk Payment(?:\s*\(\d+\))?$/i);
}


async function approvePendingApprovalSection(
  page: Page,
  sectionTitle: RegExp
): Promise<void> {
  await page.goto(`${BASE_URL}/approvals`);

  if (/login|signin|sign-in/i.test(page.url())) {
    throw new Error(
      'Approver session is not logged in. Check approver-auth.json sessionStorage.'
    );
  }

  await expect(
    page.getByRole('heading', { name: /Approval Management/i })
  ).toBeVisible({ timeout: 30_000 });

  const heading = page.getByRole('heading', { name: sectionTitle });
  await expect(heading).toBeVisible({ timeout: 15_000 });
  const trigger = heading.locator('xpath=ancestor::button[1]');
  const section = getApprovalSection(heading);
  await trigger.click();

  const sectionName = (await heading.innerText())
    .replace(/\s*\(\d+\)\s*$/, '')
    .trim()
    .toLowerCase();
  const emptyState = section.getByText(
    new RegExp(
      `^No ${escapeRegExp(sectionName)} requests found\\.$`,
      'i'
    )
  );
  const rows = section.locator('tbody tr');
  await expect(rows.first().or(emptyState).or(section.getByRole('table'))).toBeVisible({
    timeout: 20_000,
  });
  if (await emptyState.isVisible()) return;

  const pendingRows = rows.filter({ has: page.getByText(/Pending Approval/i) });
  if ((await pendingRows.count()) === 0) {
    console.log(`No pending ${sectionName} requests; approval check passed.`);
    return;
  }

  const pendingRow = pendingRows
    .filter({ has: page.getByRole('button', { name: /^Approve$/i }) })
    .first();

  await expect(
    pendingRow,
    `A pending ${sectionName} request exists, but no Approve action is available.`
  ).toBeVisible({ timeout: 15_000 });

  await pendingRow.getByRole('button', { name: /^Approve$/i }).click();

  const saveAndApproveBtn = page.getByRole('button', { name: /Save and Approve/i });
  const confirmButton = page
    .getByRole('dialog')
    .getByRole('button', { name: /^(Confirm Approval|Approve \d+ Item|Approve)$/i });

  await expect(confirmButton.or(saveAndApproveBtn)).toBeVisible({ timeout: 15_000 });

  if (await saveAndApproveBtn.isVisible().catch(() => false)) {
    await saveAndApproveBtn.click();
    await expect(page.getByText(/approved|success/i).first()).toBeVisible({ timeout: 20_000 });
    return;
  }

  await confirmButton.click();
  await expect(
    page.getByRole('tab', { name: /^Approved$/i }).or(page.getByText(/approved|success/i)).first()
  ).toBeVisible({ timeout: 20_000 });
}

function getApprovalSection(heading: Locator): Locator {
  return heading.locator('xpath=ancestor::div[contains(@class,"rounded-xl")][1]');
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}