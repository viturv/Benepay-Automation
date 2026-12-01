import { test, expect } from '../utils/adminFixture.js';
import { openNamedClientForEdit } from '../utils/clientEditHelpers.js';

test('Discarding client edits leaves the selected client unchanged', async ({ page }) => {
  const originalClientName = await openNamedClientForEdit(page);
  const shortName = page.getByPlaceholder('Max 10 chars');
  await expect(shortName).toBeEditable();
  const originalShortName = await shortName.inputValue();
  await shortName.fill(originalShortName === 'TEMP' ? 'TEST' : 'TEMP');

  await page.getByRole('button', { name: /Back to clients/i }).click();
  const discardDialog = page.getByRole('alertdialog', { name: /Save your changes/i });
  await expect(discardDialog).toBeVisible();
  await discardDialog.getByRole('button', { name: 'Discard Changes' }).click();

  await expect(page.getByRole('heading', { name: 'Clients' })).toBeVisible();
  const selectedClientRow = page.locator('table tbody tr').filter({ hasText: originalClientName }).first();
  await expect(selectedClientRow.getByRole('cell').first().locator('div.font-medium')).toHaveText(
    originalClientName
  );
});
