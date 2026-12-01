import { expect, test, type Locator, type Page } from '@playwright/test';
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

  const section = getApprovalSection(page, sectionTitle);

  if (!(await section.isVisible({ timeout: 10_000 }).catch(() => false))) {
    test.skip(true, `No pending approval section found for ${sectionTitle}`);
    return;
  }

  const pendingRow = section
    .locator('tbody tr')
    .filter({ has: page.getByText(/Pending Approval/i) })
    .filter({ has: page.getByRole('button', { name: /^Approve$/i }) })
    .first();

  if (!(await pendingRow.isVisible({ timeout: 10_000 }).catch(() => false))) {
    test.skip(true, `No pending approval row found for ${sectionTitle}`);
    return;
  }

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

function getApprovalSection(page: Page, sectionTitle: RegExp): Locator {
  return page
    .getByRole('heading', { name: sectionTitle })
    .locator('xpath=ancestor::div[contains(@class,"rounded-xl")][1]');
}