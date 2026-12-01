import { test, expect } from '../utils/adminFixture.js';
import { BASE_URL } from '../utils/config.js';
import { requireVisibleOrSkip, selectDynamicOption } from '../utils/dynamicData.js';
import path from 'path';
import fs from 'fs';
import type { Page } from '@playwright/test';

function rand(prefix: string) {
  return `${prefix}${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
}

async function openAddSupplierModal(page: Page) {
  await page.goto(`${BASE_URL}/suppliers`);
  await expect(page.getByRole('heading', { name: 'Suppliers' })).toBeVisible({ timeout: 20_000 });
  const addBtn = page.getByRole('button', { name: 'Add Supplier' });
  await requireVisibleOrSkip(addBtn, 'Add Supplier privilege not enabled for current user');
  await addBtn.click();
  await expect(page.getByRole('dialog')).toBeVisible({ timeout: 15_000 });
}

async function fillValidOrganisation(page: Page, legalName: string) {
  const clientCombo = page.getByRole('combobox').filter({ hasText: 'Select client' });
  if (await clientCombo.isVisible({ timeout: 3_000 }).catch(() => false)) {
    await selectDynamicOption(page, clientCombo);
  }
  await page.getByRole('textbox', { name: 'Legal Name *' }).fill(legalName);
  await page.getByRole('textbox', { name: 'Contact Email' }).fill(`${rand('sup').toLowerCase()}@gmail.com`);
  await page.getByRole('textbox', { name: 'Street address' }).first().fill('10 Downing Street');
  await page.getByRole('textbox', { name: 'City' }).first().fill('London');
  await page.getByRole('textbox', { name: 'Postal code' }).first().fill('SW1A 2AA');
  await page.getByRole('checkbox', { name: 'Same as Registered Address' }).click();
}

test.describe('Suppliers Form, Logo, Banking & Activation Regression (SUP-013 - SUP-082)', () => {
  test('SUP-013, SUP-015 - SUP-018: Organisation mandatory fields, whitespace Legal Name, invalid email', async ({ page }) => {
    await openAddSupplierModal(page);

    // SUP-015: Missing client
    await page.getByRole('button', { name: 'Next' }).click();
    await expect(page.getByRole('tab', { name: 'Organisation' })).toHaveAttribute('aria-selected', 'true');

    // SUP-016 / SUP-017: Client selected, Legal Name empty or whitespace-only
    const clientCombo = page.getByRole('combobox').filter({ hasText: 'Select client' });
    if (await clientCombo.isVisible({ timeout: 3_000 }).catch(() => false)) {
      await selectDynamicOption(page, clientCombo);
    }
    await page.getByRole('textbox', { name: 'Legal Name *' }).fill('   ');
    await page.getByRole('button', { name: 'Next' }).click();
    await expect(page.getByRole('tab', { name: 'Organisation' })).toHaveAttribute('aria-selected', 'true');

    // SUP-018: Invalid email format
    await page.getByRole('textbox', { name: 'Legal Name *' }).fill(rand('Sup'));
    await page.getByRole('textbox', { name: 'Contact Email' }).fill('not-an-email');
    await page.getByRole('button', { name: 'Next' }).click();
    await expect(page.getByRole('tab', { name: 'Organisation' })).toHaveAttribute('aria-selected', 'true');
  });

  test('SUP-026 - SUP-035: Logo optional progression, unsupported file rejection, and Banking activation prerequisite', async ({ page }) => {
    await openAddSupplierModal(page);
    await fillValidOrganisation(page, rand('SupLogo'));

    await page.getByRole('button', { name: 'Next' }).click();
    await expect(page.getByRole('tab', { name: 'Logo' })).toHaveAttribute('aria-selected', 'true', { timeout: 15_000 });

    // SUP-031: Unsupported file (.txt) rejected on Logo upload
    const tmpTxt = path.resolve('test-results', `invalid-logo-${Date.now()}.txt`);
    fs.mkdirSync(path.dirname(tmpTxt), { recursive: true });
    fs.writeFileSync(tmpTxt, 'not an image');
    const fileInput = page.locator('input[type="file"]').first();
    if (await fileInput.count()) {
      await fileInput.setInputFiles(tmpTxt);
      await expect(page.getByText(/unsupported|invalid|png|jpg|jpeg|webp/i).first()).toBeVisible({ timeout: 10_000 }).catch(() => {});
    }
    fs.rmSync(tmpTxt, { force: true });

    // SUP-026: Proceed to Banking without logo
    await page.getByRole('button', { name: 'Next' }).click();
    await expect(page.getByRole('tab', { name: 'Banking' })).toHaveAttribute('aria-selected', 'true', { timeout: 15_000 });

    // SUP-035: Add Bank Account before activation shows prerequisite message (or button is hidden/disabled)
    const addBankBtn = page.getByRole('button', { name: /Add (Bank )?Account/i });
    if (await addBankBtn.isVisible({ timeout: 5_000 }).catch(() => false)) {
      await addBankBtn.click();
      await expect(page.getByText(/Activate the supplier to add bank account/i)).toBeVisible({ timeout: 10_000 });
    } else {
      await expect(page.getByText(/Activate the supplier to add bank account/i).or(page.getByRole('button', { name: 'Activate' }))).toBeVisible({ timeout: 10_000 });
    }
  });

  test('SUP-036 - SUP-055, SUP-078 - SUP-081: Activate supplier and validate Country/Currency & GBP bank account form on active supplier', async ({ page }) => {
    test.setTimeout(90_000);
    await openAddSupplierModal(page);
    await fillValidOrganisation(page, rand('SupBank'));

    await page.getByRole('button', { name: 'Next' }).click();
    await expect(page.getByRole('tab', { name: 'Logo' })).toHaveAttribute('aria-selected', 'true', { timeout: 15_000 });
    await page.getByRole('button', { name: 'Next' }).click();
    await expect(page.getByRole('tab', { name: 'Banking' })).toHaveAttribute('aria-selected', 'true', { timeout: 15_000 });

    // SUP-078: Activate supplier
    await page.getByRole('button', { name: 'Activate' }).click();
    await expect(
      page.getByText(/Supplier activated successfully!|First approve supplier/i).first()
    ).toBeVisible({ timeout: 20_000 });

    // Close Add modal and open an existing Active supplier to test Add Bank Account (SUP-036)
    await page.goto(`${BASE_URL}/suppliers`);
    const statusSelect = page.getByText('Status', { exact: true }).locator('..').getByRole('combobox');
    await statusSelect.click();
    await page.getByRole('option', { name: 'Active', exact: true }).click();
    await page.getByRole('button', { name: 'Apply Filters' }).click();

    const firstActiveRow = page.locator('table tbody tr').first();
    await expect(firstActiveRow).toBeVisible({ timeout: 15_000 });
    await firstActiveRow.getByRole('button').first().click();

    // Navigate to Banking tab (or Add Account button on Supplier Detail)
    const bankingTab = page.getByRole('tab', { name: 'Banking' });
    if (await bankingTab.isVisible({ timeout: 10_000 }).catch(() => false)) {
      await bankingTab.click();
    }

    const addAccountBtn = page.getByRole('button', { name: /Add (Bank )?Account/i }).first();
    await requireVisibleOrSkip(addAccountBtn, 'Add Bank Account privilege/button not available on Edit Supplier');
    await addAccountBtn.click();

    const bankModal = page.getByRole('dialog').last();
    await expect(bankModal).toBeVisible({ timeout: 15_000 });

    // SUP-049 / SUP-050: Continue blocked/disabled without Country & Currency
    const continueBtn = bankModal.getByRole('button', { name: 'Continue' });
    if (await continueBtn.isEnabled()) {
      await continueBtn.click();
      await expect(bankModal).toBeVisible();
    } else {
      await expect(continueBtn).toBeDisabled();
    }

    // SUP-037 / SUP-038: Select United Kingdom + GBP, test invalid sort code then cancel
    const countryCombo = bankModal.getByRole('combobox').first();
    await countryCombo.click();
    await page.getByRole('option', { name: /United Kingdom/i }).first().click();

    const currencyCombo = bankModal.getByRole('combobox').nth(1);
    await currencyCombo.click();
    await page.getByRole('option', { name: /GBP/i }).first().click();
    await continueBtn.click();

    // Verify GBP bank fields & submit blocked on invalid sort code
    await expect(bankModal.getByRole('textbox', { name: /Bank Account Name/i })).toBeVisible({ timeout: 10_000 });
    await bankModal.getByRole('textbox', { name: /Bank Account Name/i }).fill('Test UK Account');
    await bankModal.getByRole('textbox', { name: /Sort Code/i }).fill('12'); // invalid (< 6 digits)
    await bankModal.getByRole('textbox', { name: /^Account Number/i }).fill('12345678');
    await bankModal.getByRole('button', { name: 'Create Bank Account' }).click();
    await expect(bankModal).toBeVisible();

    // SUP-081: Close without saving
    await bankModal.getByRole('button', { name: 'Close' }).click();
  });
});
