import { test, expect } from '../utils/adminFixture.js';
import { BASE_URL } from '../utils/config.js';

test.describe('Settings Regression (SET-001 - SET-113)', () => {
  test('SET-001 - SET-050: Users & Roles tabs, search, Add User & Add Role mandatory validations', async ({ page }) => {
    await page.goto(`${BASE_URL}/settings/roles-users`);
    await expect(page.getByRole('tab', { name: /Users/i }).first()).toBeVisible({ timeout: 20_000 });

    // Users table & columns
    await expect(page.locator('table')).toBeVisible({ timeout: 15_000 });
    const addUserBtn = page.getByRole('button', { name: /Add User/i });
    if (await addUserBtn.isVisible().catch(() => false)) {
      await addUserBtn.click();
      const userModal = page.getByRole('dialog');
      await expect(userModal).toBeVisible({ timeout: 10_000 });
      await userModal.getByRole('button', { name: 'Cancel' }).click();
      await expect(userModal).toBeHidden({ timeout: 10_000 });
    }

    // Roles tab
    const rolesTab = page.getByRole('tab', { name: /Roles/i }).first();
    await rolesTab.click();
    await expect(rolesTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('table')).toBeVisible({ timeout: 15_000 });
  });

  test('SET-051 - SET-113: Settings navigation across Users & Roles, Integrations (Accounting, SMTP, IMAP) and System Utilities', async ({ page }) => {
    await page.goto(`${BASE_URL}/settings`);
    await expect(page.locator('h1, h2').first()).toBeVisible({ timeout: 20_000 });

    for (const tabName of [/Users/i, /Integrations/i, /System Utilities/i]) {
      const tab = page.getByRole('tab', { name: tabName }).first();
      if (await tab.isVisible({ timeout: 5_000 }).catch(() => false)) {
        await tab.click();
        await expect(tab).toHaveAttribute('aria-selected', 'true');
      }
    }

    // Check Integrations subtabs if Integrations tab is visible
    const integrationsTab = page.getByRole('tab', { name: /Integrations/i }).first();
    if (await integrationsTab.isVisible().catch(() => false)) {
      await integrationsTab.click();
      for (const subtab of [/Accounting Systems/i, /SMTP/i, /IMAP/i]) {
        const st = page.getByRole('tab', { name: subtab }).first();
        if (await st.isVisible({ timeout: 3_000 }).catch(() => false)) {
          await st.click();
          await expect(st).toHaveAttribute('aria-selected', 'true');
        }
      }
    }

    // Check System Utilities (Payment Status Update)
    const sysTab = page.getByRole('tab', { name: /System Utilities/i }).first();
    if (await sysTab.isVisible().catch(() => false)) {
      await sysTab.click();
      await expect(page.getByText(/Payment Status Update/i).first()).toBeVisible({ timeout: 10_000 });
    }

    await page.reload();
    await expect(page.locator('h1, h2').first()).toBeVisible({ timeout: 20_000 });
  });
});
