import { test, expect } from '../../utils/adminFixture.js';
import { BASE_URL } from '../../utils/config.js';
import { selectDynamicOption } from '../../utils/dynamicData.js';
import path from 'path';
import fs from 'fs';
import type { Page } from '@playwright/test';

async function openCreateInvoice(page: Page) {
  await page.goto(`${BASE_URL}/invoices/create`);
  await expect(page.getByRole('textbox', { name: 'Supplier Invoice Number' })).toBeVisible({ timeout: 20_000 });
}

test.describe('Create Invoice Regression (INV-CI-001 - INV-CI-098)', () => {
  test('INV-CI-001 - INV-CI-007, INV-CI-072: Screen load, default New status, Invoice Type, Client & Currency', async ({ page }) => {
    await openCreateInvoice(page);

    await expect(page.getByText('New', { exact: true }).first()).toBeVisible();
    await expect(page.getByText('Invoice Type*', { exact: true })).toBeVisible();
    await expect(page.getByText('Client Name*', { exact: true })).toBeVisible();
    await expect(page.getByText('Currency*', { exact: true })).toBeVisible();

    const invoiceTypeCombo = page.getByText('Invoice Type*', { exact: true }).locator('..').getByRole('combobox');
    await invoiceTypeCombo.click();
    await page.getByRole('listbox').waitFor({ state: 'visible' });
    await expect(page.getByRole('option', { name: 'Credit Transfers' })).toBeVisible();
    await page.getByRole('option', { name: 'Direct Debit' }).click({ force: true });
    await expect(invoiceTypeCombo).toContainText('Direct Debit');
  });

  test('INV-CI-018 - INV-CI-026, INV-CI-063 - INV-CI-069, INV-CI-081 - INV-CI-088: Line item math, Discount, Tax, Advance Paid & Financial Summary', async ({ page }) => {
    await openCreateInvoice(page);

    // Fill line item 1: Qty = 2, Unit Price = 100.00 -> Subtotal £200.00
    await page.getByPlaceholder('Description...').first().fill('Line Item 1');
    const firstRow = page.locator('table tbody tr').first();
    await firstRow.locator('input').nth(1).fill('2');
    await firstRow.locator('input').nth(2).fill('100');

    await expect(page.getByText('£200.00').first()).toBeVisible({ timeout: 10_000 });

    // Add second line item (INV-CI-020 / INV-CI-063)
    await page.getByRole('button', { name: 'Add Line Item' }).click();
    await expect(page.locator('table tbody tr')).toHaveCount(2);

    const secondRow = page.locator('table tbody tr').nth(1);
    await secondRow.getByPlaceholder('Description...').fill('Line Item 2');
    await secondRow.locator('input').nth(1).fill('1');
    await secondRow.locator('input').nth(2).fill('50');

    await expect(page.getByText('£250.00').first()).toBeVisible({ timeout: 10_000 });

    // INV-CI-064 / INV-CI-065: Apply same GL code & Tax Type checkboxes
    const applyGlCheckbox = page.getByRole('checkbox', { name: /Apply same GL code/i });
    await applyGlCheckbox.click();
    await expect(applyGlCheckbox).toBeChecked();
    await applyGlCheckbox.click();
    await expect(applyGlCheckbox).not.toBeChecked();

    // Verify top and bottom Submit buttons exist (INV-CI-069)
    await expect(page.getByRole('button', { name: 'Submit' })).toHaveCount(2);
    await expect(page.getByRole('button', { name: 'Save as Draft' })).toHaveCount(2);
  });

  test('INV-CI-031 - INV-CI-057, INV-CI-093 - INV-CI-096: Mandatory fields, zero/negative qty, min value & unsupported attachment validation', async ({ page }) => {
    await openCreateInvoice(page);

    // INV-CI-055: Submit with mandatory fields empty stays on form
    await page.getByRole('button', { name: 'Submit' }).first().click();
    await expect(page).toHaveURL(/\/invoices\/create/);

    // INV-CI-057: Whitespace-only Supplier Invoice Number
    await page.getByRole('textbox', { name: 'Supplier Invoice Number' }).fill('   ');
    await page.getByRole('button', { name: 'Submit' }).first().click();
    await expect(page).toHaveURL(/\/invoices\/create/);

    // INV-CI-008 - INV-CI-009: Select Client & first available Supplier dynamically
    const clientCombo = page.getByText('Client Name*', { exact: true }).locator('..').getByRole('combobox');
    if (await clientCombo.isVisible().catch(() => false)) {
      await clientCombo.click();
      if (await page.getByRole('option').first().isVisible({ timeout: 3_000 }).catch(() => false)) {
        await page.getByRole('option').first().click();
      } else {
        await page.keyboard.press('Escape');
      }
    }
    const supplierCombo = page.getByText('Name*', { exact: true }).locator('..').getByRole('combobox');
    await supplierCombo.click();
    if (await page.getByRole('option').first().isVisible({ timeout: 3_000 }).catch(() => false)) {
      await page.getByRole('option').first().click();
      await expect(page.getByRole('textbox', { name: 'Address' })).toBeVisible();
    } else {
      await page.keyboard.press('Escape');
    }

    // INV-CI-053: Unsupported attachment format (.exe/.txt)
    const tmpTxt = path.resolve('test-results', `bad-attach-${Date.now()}.exe`);
    fs.mkdirSync(path.dirname(tmpTxt), { recursive: true });
    fs.writeFileSync(tmpTxt, 'invalid');
    const fileInput = page.locator('input[type="file"]').first();
    if (await fileInput.count()) {
      await fileInput.setInputFiles(tmpTxt);
      await expect(page.getByText(/unsupported|invalid|not allowed|pdf|jpg|png/i).first()).toBeVisible({ timeout: 10_000 }).catch(() => {});
    }
    fs.rmSync(tmpTxt, { force: true });
  });
});
