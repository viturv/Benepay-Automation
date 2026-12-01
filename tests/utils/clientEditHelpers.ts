import { expect, type Page } from '@playwright/test';
import { BASE_URL } from './config.js';

export async function openNamedClientForEdit(
  page: Page,
  activeTab: 'Organisation & Contacts' | 'Accounts' = 'Organisation & Contacts',
): Promise<string> {
  await page.goto(`${BASE_URL}/client-debtors`);
  await expect(page.getByRole('heading', { name: 'Clients' })).toBeVisible({
    timeout: 20_000,
  });

  const rows = page.locator('table tbody tr');
  await expect(rows.first()).toBeVisible({ timeout: 20_000 });

  for (let index = 0; index < await rows.count(); index += 1) {
    const row = rows.nth(index);
    const clientName = (
      (await row.getByRole('cell').first().locator('div.font-medium').first().textContent()) ?? ''
    ).trim();

    if (!clientName) continue;

    await row.getByRole('button', { name: 'View / Edit' }).click();
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

    await page.getByRole('tab', { name: 'Accounts' }).click();
    await expect(page.getByPlaceholder('Enter parent account ID')).toBeVisible();
    if (activeTab !== 'Accounts') {
      await page.getByRole('tab', { name: activeTab }).click();
    }

    await page.getByRole('button', { name: 'Edit' }).click();

    if (activeTab === 'Accounts') {
      await expect(page.getByPlaceholder('Login Id')).toBeEditable();
    } else {
      await expect(page.getByPlaceholder('Enter client name')).toHaveValue(clientName);
      await expect(page.getByRole('button', { name: 'Save Changes' })).toBeVisible();
    }

    return clientName;
  }

  throw new Error('No client with a populated client name is available on the current page.');
}
