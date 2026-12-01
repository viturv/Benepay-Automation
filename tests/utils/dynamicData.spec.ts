import { expect, test } from '@playwright/test';
import { requireVisible, selectDynamicOption } from './dynamicData.js';

test('selectDynamicOption ignores placeholders and selects the first available value', async ({ page }) => {
  await page.setContent(`
    <button role="combobox">Select client</button>
    <div role="listbox">
      <div role="option">All</div>
      <div role="option">Select client</div>
      <div role="option">Example Client</div>
    </div>
  `);

  const selected = await selectDynamicOption(page, page.getByRole('combobox'));

  expect(selected).toBe('Example Client');
});

test('selectDynamicOption prefers a matching available value', async ({ page }) => {
  await page.setContent(`
    <button role="combobox">Select client</button>
    <div role="listbox">
      <div role="option">First Client</div>
      <div role="option">Preferred Client</div>
    </div>
  `);

  const selected = await selectDynamicOption(
    page,
    page.getByRole('combobox'),
    'Preferred Client'
  );

  expect(selected).toBe('Preferred Client');
});

test('selectDynamicOption reports when a dropdown has no selectable data', async ({ page }) => {
  await page.setContent(`
    <button role="combobox">Supplier account</button>
    <div role="listbox">
      <div role="option">No supplier accounts available</div>
    </div>
  `);

  let errorMessage = '';
  try {
    await selectDynamicOption(page, page.getByRole('combobox'));
  } catch (error) {
    errorMessage = error instanceof Error ? error.message : String(error);
  }

  expect(errorMessage).toContain('No selectable options found');
});

test('requireVisible waits for a feature to become visible', async ({ page }) => {
  await page.setContent(`
    <button id="delayed" style="display: none">Available</button>
    <script>
      setTimeout(() => {
        document.querySelector('#delayed').style.display = 'block';
      }, 100);
    </script>
  `);

  await requireVisible(
    page.locator('#delayed'),
    'Feature is unavailable',
    2_000
  );
  await expect(page.locator('#delayed')).toBeVisible();
});
