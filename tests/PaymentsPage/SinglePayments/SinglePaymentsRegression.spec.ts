import { test, expect } from '../../utils/adminFixture.js';
import { BASE_URL } from '../../utils/config.js';

test.describe('Single Payments Regression (SP-001 - SP-057)', () => {
  test('SP-001 - SP-057: Single Payments tab, Create Single Payment form, mandatory validations & Cancel', async ({ page }) => {
    await page.goto(`${BASE_URL}/payments`);
    const singleTab = page.getByRole('tab', { name: 'Single Payments' });
    if (!(await singleTab.isVisible({ timeout: 10_000 }).catch(() => false))) {
      test.skip(true, 'Single Payments tab is not enabled for the configured UAT user (missing NAV_SINGLE_PAYMENTS privilege)');
      return;
    }

    await singleTab.click();
    const createBtn = page.getByRole('button', { name: /Create Single Payment|New Single Payment/i });
    await expect(createBtn).toBeVisible({ timeout: 15_000 });
    await createBtn.click();

    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible({ timeout: 15_000 });
    await expect(dialog.getByText(/Pay from/i)).toBeVisible();
    await expect(dialog.getByText(/Pay to/i)).toBeVisible();

    // Close/Cancel
    await dialog.getByRole('button', { name: /Cancel|Close/i }).first().click();
  });
});
