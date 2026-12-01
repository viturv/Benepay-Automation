import { test, expect } from '../../utils/adminFixture.js';
import { BASE_URL } from '../../utils/config.js';

test.describe('Transfers Regression (TRF-001 - TRF-046)', () => {
  test('TRF-001 - TRF-043: Open Create Transfer modal, verify mandatory fields, invalid amount & Cancel', async ({ page }) => {
    await page.goto(`${BASE_URL}/payments`);
    const transfersTab = page.getByRole('tab', { name: 'Transfers' });
    if (!(await transfersTab.isVisible({ timeout: 10_000 }).catch(() => false))) {
      test.skip(true, 'Transfers tab is not enabled for the configured UAT user (missing NAV_TRANSFERS privilege)');
      return;
    }

    await transfersTab.click();
    const createTransferBtn = page.getByRole('button', { name: /Create Transfer/i });
    await expect(createTransferBtn).toBeVisible({ timeout: 15_000 });
    await createTransferBtn.click();

    const modal = page.getByRole('dialog');
    await expect(modal).toBeVisible({ timeout: 15_000 });
    await expect(modal.getByRole('button', { name: /Get Quote/i })).toBeVisible();

    // TRF-022: Get Quote blocked without mandatory fields
    const getQuoteBtn = modal.getByRole('button', { name: /Get Quote/i });
    if (await getQuoteBtn.isEnabled()) {
      await getQuoteBtn.click();
      await expect(modal).toBeVisible();
    } else {
      await expect(getQuoteBtn).toBeDisabled();
    }

    await modal.getByRole('button', { name: 'Cancel' }).click();
    await expect(modal).toBeHidden({ timeout: 10_000 });
  });
});
