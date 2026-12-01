import { test, expect } from '../utils/adminFixture.js';
import { openNamedClientForEdit } from '../utils/clientEditHelpers.js';

test('shows a validation error when saving without a client name', async ({ page }) => {
  const originalClientName = await openNamedClientForEdit(page);
  await page.getByPlaceholder('Enter client name').fill('');

  let updateBody: { clientEntity?: { clientName?: string } } | undefined;
  let updatePath: string | undefined;
  await page.route('**/*', async (route) => {
    const request = route.request();

    if (request.method() !== 'PUT') {
      await route.continue();
      return;
    }

    updatePath = new URL(request.url()).pathname;
    updateBody = request.postDataJSON();
    await route.fulfill({
      status: 400,
      contentType: 'application/json',
      body: JSON.stringify({ message: 'Client Name is required' }),
    });
  });

  await page.getByRole('button', { name: 'Save Changes' }).click();
  const validationDialog = page.getByRole('dialog', { name: 'Validation Error' });
  await expect(validationDialog).toBeVisible();
  await expect(validationDialog.getByText('Client Name is required')).toBeVisible();
  expect(updatePath ?? '').toMatch(/\/v1\/clients\/\d+$/);
  expect(updateBody?.clientEntity?.clientName).toBe('');

  await validationDialog.getByRole('button', { name: 'Close' }).first().click();
  await page.getByRole('button', { name: 'Cancel' }).click();
  const discardDialog = page.getByRole('alertdialog', { name: /Save your changes/i });
  await expect(discardDialog).toBeVisible();
  await discardDialog.getByRole('button', { name: 'Discard Changes' }).click();
  await expect(page.getByRole('textbox').first()).toHaveValue(originalClientName);
});