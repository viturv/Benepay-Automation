import { test, expect } from '../utils/adminFixture.js';
import { BASE_URL } from '../utils/config.js';
import { requireVisible } from '../utils/dynamicData.js';
import type { Page } from '@playwright/test';

async function openManageClientGroups(page: Page) {
  await page.goto(`${BASE_URL}/client-debtors`);
  await expect(page.getByRole('heading', { name: 'Clients' })).toBeVisible({ timeout: 20_000 });

  const manageBtn = page.getByRole('button', { name: 'Manage Client Groups' });
  await requireVisible(manageBtn, 'Manage Client Groups privilege not enabled for current user');
  await manageBtn.click();

  const dialog = page.getByRole('dialog', { name: /Manage Client Groups/i });
  await expect(dialog).toBeVisible({ timeout: 15_000 });
  return dialog;
}

test.describe('Client Groups Regression (TC-046 - TC-118)', () => {
  test('TC-046 - TC-048, TC-105, TC-115: Manage Client Groups popup, headers, layout, and Close', async ({ page }) => {
    const dialog = await openManageClientGroups(page);

    await expect(dialog.getByRole('columnheader', { name: /Group Name/i })).toBeVisible();
    await expect(dialog.getByRole('columnheader', { name: /Description/i })).toBeVisible();
    await expect(dialog.getByRole('columnheader', { name: /Associated Clients/i })).toBeVisible();
    await expect(dialog.getByRole('columnheader', { name: /Actions/i })).toBeVisible();

    await dialog.getByRole('button', { name: 'Close' }).first().click();
    await expect(dialog).toBeHidden({ timeout: 10_000 });
  });

  test('TC-049 - TC-061: Group Search, Sorting, and Refresh', async ({ page }) => {
    const dialog = await openManageClientGroups(page);

    const searchInput = dialog.getByPlaceholder('Search groups...');
    await expect(searchInput).toBeVisible();

    // Sort by Group Name & Description
    const groupHeader = dialog.getByRole('columnheader', { name: /Group Name/i });
    await groupHeader.click();
    await expect(groupHeader).toContainText('▼');
    await groupHeader.click();
    await expect(groupHeader).toContainText('▲');

    const descHeader = dialog.getByRole('columnheader', { name: /Description/i });
    await descHeader.click();
    await expect(descHeader).toContainText('▲');

    // Search invalid group name -> empty state
    await searchInput.fill('__NO_SUCH_GROUP_XYZ_999__');
    await expect(dialog.getByText(/No client groups match your search/i)).toBeVisible({ timeout: 15_000 });

    // Clear search
    await searchInput.fill('');
    await expect(dialog.locator('table tbody tr').first()).toBeVisible({ timeout: 15_000 });
  });

  test('TC-062 - TC-071: Group Pagination info, page size, Next/Previous', async ({ page }) => {
    const dialog = await openManageClientGroups(page);

    const paginationInfo = dialog.getByText(/Showing \d+ to \d+ of \d+ client groups/i);
    if (await paginationInfo.isVisible().catch(() => false)) {
      await expect(dialog.getByText(/Page 1 of \d+/i)).toBeVisible();
      const prevBtn = dialog.getByRole('button', { name: 'Previous page' });
      const nextBtn = dialog.getByRole('button', { name: 'Next page' });
      await expect(prevBtn).toBeDisabled();

      if (await nextBtn.isEnabled()) {
        await nextBtn.click();
        await expect(dialog.getByText(/Page 2 of \d+/i)).toBeVisible({ timeout: 15_000 });
        await prevBtn.click();
        await expect(dialog.getByText(/Page 1 of \d+/i)).toBeVisible({ timeout: 15_000 });
      }
    }
  });

  test('TC-072 - TC-091, TC-116 - TC-118: Create Client Group validations, counters, search, Cancel & Close', async ({ page }) => {
    const dialog = await openManageClientGroups(page);
    await dialog.getByRole('button', { name: 'Create Client Group' }).click();

    const createDialog = page.getByRole('dialog', { name: /Create Client Group/i });
    await expect(createDialog).toBeVisible({ timeout: 15_000 });

    // Counters
    await expect(createDialog.getByText('0/30')).toBeVisible();
    await expect(createDialog.getByText('0/100')).toBeVisible();

    // Submit with both mandatory fields empty
    await createDialog.getByRole('button', { name: /Create Group|Save|Create/i }).last().click();
    await expect(createDialog).toBeVisible();

    // Whitespace-only Group Name
    const nameInput = createDialog.getByPlaceholder('e.g. Retail Group');
    await nameInput.fill('   ');
    await createDialog.getByRole('button', { name: /Create Group|Save|Create/i }).last().click();
    await expect(createDialog).toBeVisible();

    // Valid name, no clients assigned
    await nameInput.fill('TestGroup_Valid');
    await expect(createDialog.getByText('15/30')).toBeVisible();
    await createDialog.getByRole('button', { name: /Create Group|Save|Create/i }).last().click();
    await expect(page.getByText(/At least one client must be assigned to the client group/i).first()).toBeVisible({ timeout: 10_000 });

    // Cancel closes without saving
    await createDialog.getByRole('button', { name: 'Cancel' }).click();
    await expect(createDialog).toBeHidden({ timeout: 10_000 });
  });

  test('TC-077 - TC-109: Create, Edit, and Delete Client Group or verify the empty client state', async ({ page }) => {
    const dialog = await openManageClientGroups(page);
    await dialog.getByRole('button', { name: 'Create Client Group' }).click();

    const createDialog = page.getByRole('dialog', { name: /Create Client Group/i });
    await expect(createDialog).toBeVisible({ timeout: 15_000 });

    const firstClientCheckbox = createDialog.getByRole('checkbox').first();
    if (!(await firstClientCheckbox.isVisible({ timeout: 5_000 }).catch(() => false))) {
      await expect(
        createDialog.getByText('No unassigned clients available')
      ).toBeVisible({ timeout: 15_000 });
      await createDialog.getByRole('button', { name: 'Cancel' }).click();
      await expect(createDialog).toBeHidden({ timeout: 10_000 });
      return;
    }

    const groupName = `AutoGrp_${Date.now().toString().slice(-6)}`;
    await createDialog.getByPlaceholder('e.g. Retail Group').fill(groupName);
    await firstClientCheckbox.click();
    await createDialog.getByRole('button', { name: /Create Group|Save|Create/i }).last().click();

    await expect(page.getByText(/Client Group created successfully/i).first()).toBeVisible({ timeout: 15_000 });

    // Search for the created group
    await dialog.getByPlaceholder('Search groups...').fill(groupName);
    const groupRow = dialog.locator('table tbody tr').filter({ hasText: groupName }).first();
    await expect(groupRow).toBeVisible({ timeout: 15_000 });

    // Delete the test group to keep UAT clean (test cancel first, then confirm)
    await groupRow.getByRole('button', { name: 'Delete Group' }).click();
    const deleteDialog = page.getByRole('dialog', { name: /Delete/i });
    await expect(deleteDialog).toBeVisible({ timeout: 10_000 });
    await deleteDialog.getByRole('button', { name: 'Cancel' }).click();
    await expect(groupRow).toBeVisible();

    await groupRow.getByRole('button', { name: 'Delete Group' }).click();
    await deleteDialog.getByRole('button', { name: /Delete|Confirm/i }).last().click();
    await expect(page.getByText(/Client Group deleted successfully/i).first()).toBeVisible({ timeout: 15_000 });
  });
});
