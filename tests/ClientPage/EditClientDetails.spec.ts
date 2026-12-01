import { test, expect } from '../utils/adminFixture.js';
import { openNamedClientForEdit } from '../utils/clientEditHelpers.js';

test('Client details can be edited without saving changes', async ({ page }) => {
  const originalClientName = await openNamedClientForEdit(page);
  const clientName = page.getByPlaceholder('Enter client name');
  await expect(clientName).toBeEditable();
  await clientName.fill(`${originalClientName} - temporary`);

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
