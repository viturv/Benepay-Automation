import { test, expect } from '../utils/adminFixture.js';
import { openNamedClientForEdit } from '../utils/clientEditHelpers.js';

test('asks before leaving Accounts with unsaved changes', async ({ page }) => {
  await openNamedClientForEdit(page, 'Accounts');

  const loginId = page.getByPlaceholder('Login Id');
  const originalLoginId = await loginId.inputValue();
  await loginId.fill(`${originalLoginId}__test`);

  await page.getByRole('tab', { name: 'Organisation & Contacts' }).click();
  const unsavedChangesDialog = page.getByRole('alertdialog', {
    name: /Save your changes/i,
  });
  await expect(unsavedChangesDialog).toBeVisible();
  await unsavedChangesDialog.getByRole('button', { name: 'Discard Changes' }).click();

  await page.getByRole('tab', { name: 'Accounts' }).click();
  await expect(loginId).toHaveValue(originalLoginId);
});