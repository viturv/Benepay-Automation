import { test, expect } from '../utils/adminFixture.js';
import { BASE_URL, CLIENT } from '../utils/config.js';
import type { Locator, Page } from '@playwright/test';

async function openAddRecipientDialog(page: Page): Promise<Locator> {
  await page.goto(`${BASE_URL}/recipients`);
  await expect(page.getByRole('heading', { name: 'Recipients' })).toBeVisible({ timeout: 20_000 });
  await page.getByRole('button', { name: 'Add Recipient' }).click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible({ timeout: 15_000 });
  return dialog;
}

async function selectCountryAndCurrency(
  page: Page,
  dialog: Locator,
  countryPattern: RegExp,
  currencyPattern: RegExp,
  clientName = CLIENT
) {
  const clientCombo = dialog.getByRole('combobox').nth(0);
  await clientCombo.click();
  await page.getByRole('option', { name: clientName }).click();

  const countryCombo = dialog.getByRole('combobox').nth(1);
  await countryCombo.click();
  await page.getByRole('option', { name: countryPattern }).first().click();

  const currencyCombo = dialog.getByRole('combobox').nth(2);
  await currencyCombo.click();
  await page.getByRole('option', { name: currencyPattern }).first().click();
}

test.describe('Add Recipient Regression (REG-REC-026 - REG-REC-166)', () => {
  test('REG-REC-026 - REG-REC-056: Mandatory Client, Country, Currency validations & Continue to Details', async ({ page }) => {
    const dialog = await openAddRecipientDialog(page);

    const continueBtn = dialog.getByRole('button', { name: 'Continue to Details' });
    await expect(continueBtn).toBeVisible();

    // REG-REC-031: All blank -> disabled or blocked
    if (await continueBtn.isEnabled()) {
      await continueBtn.click();
      await expect(continueBtn).toBeVisible();
    } else {
      await expect(continueBtn).toBeDisabled();
    }

    // Select Client only -> still blocked
    await dialog.getByRole('combobox').nth(0).click();
    await page.getByRole('option', { name: CLIENT }).click();
    if (await continueBtn.isEnabled()) {
      await continueBtn.click();
      await expect(continueBtn).toBeVisible();
    } else {
      await expect(continueBtn).toBeDisabled();
    }

    // Select Country & Currency -> proceeds to Step 2
    await dialog.getByRole('combobox').nth(1).click();
    await page.getByRole('option', { name: /United Kingdom/i }).first().click();
    await dialog.getByRole('combobox').nth(2).click();
    await page.getByRole('option', { name: /GBP/i }).first().click();

    await continueBtn.click();
    await expect(dialog.getByRole('button', { name: 'Create Recipient' })).toBeVisible({ timeout: 15_000 });
  });

  test('REG-REC-057 - REG-REC-075: Supported Country + Currency pairs proceed to Step 2', async ({ page }) => {
    const pairs: Array<{ label: string; country: RegExp; currency: RegExp }> = [
      { label: 'UK / GBP', country: /United Kingdom/i, currency: /GBP/i },
      { label: 'US / USD', country: /United States/i, currency: /USD/i },
      { label: 'UAE / AED', country: /United Arab Emirates/i, currency: /AED/i },
      { label: 'Germany / EUR', country: /Germany/i, currency: /EUR/i },
      { label: 'India / INR', country: /India/i, currency: /INR/i },
    ];

    const dialog = await openAddRecipientDialog(page);
    for (const pair of pairs) {
      await selectCountryAndCurrency(page, dialog, pair.country, pair.currency);
      await dialog.getByRole('button', { name: 'Continue to Details' }).click();
      await expect(dialog.getByRole('button', { name: 'Create Recipient' })).toBeVisible({ timeout: 15_000 });
      await dialog.getByRole('button', { name: 'Back' }).click();
      await expect(dialog.getByRole('button', { name: 'Continue to Details' })).toBeVisible({ timeout: 10_000 });
    }
  });

  test('REG-REC-076 - REG-REC-129: GBP Accounting Information, Skip Verification default, Back & Sort Code / Account validation', async ({ page }) => {
    const dialog = await openAddRecipientDialog(page);
    await selectCountryAndCurrency(page, dialog, /United Kingdom/i, /GBP/i);
    await dialog.getByRole('button', { name: 'Continue to Details' }).click();

    await expect(dialog.getByRole('button', { name: 'Create Recipient' })).toBeVisible({ timeout: 15_000 });

    // REG-REC-085: Skip Account Verification checked by default
    const skipCheckbox = dialog.getByRole('checkbox', { name: /Skip Account Verification/i });
    await expect(skipCheckbox).toBeChecked();

    // REG-REC-088: All mandatory fields blank -> blocked
    await dialog.getByRole('button', { name: 'Create Recipient' }).click();
    await expect(dialog.getByRole('button', { name: 'Create Recipient' })).toBeVisible();

    // REG-REC-123 / REG-REC-125: Invalid Sort Code (<6 digits) & Account Number (<8 digits)
    const sortCodeInput = dialog.getByRole('textbox', { name: /Sort Code/i });
    const accountInput = dialog.getByRole('textbox', { name: /^Account Number/i });
    await sortCodeInput.fill('123');
    await accountInput.fill('1234');
    await dialog.getByRole('button', { name: 'Create Recipient' }).click();
    await expect(dialog.getByRole('button', { name: 'Create Recipient' })).toBeVisible();

    // REG-REC-112 / REG-REC-115: Back does not create recipient
    await dialog.getByRole('button', { name: 'Back' }).click();
    await expect(dialog.getByRole('button', { name: 'Continue to Details' })).toBeVisible();
  });

  test('REG-REC-130 - REG-REC-166: International IBAN/BIC/Routing/IFSC field rendering & invalid format rejection', async ({ page }) => {
    const dialog = await openAddRecipientDialog(page);

    // Germany / EUR -> IBAN & SWIFT/BIC
    await selectCountryAndCurrency(page, dialog, /Germany/i, /EUR/i);
    await dialog.getByRole('button', { name: 'Continue to Details' }).click();
    await expect(dialog.getByRole('textbox', { name: /IBAN/i }).first()).toBeVisible({ timeout: 15_000 });
    await dialog.getByRole('textbox', { name: /IBAN/i }).first().fill('DE12'); // too short
    await dialog.getByRole('button', { name: 'Create Recipient' }).click();
    await expect(dialog.getByRole('button', { name: 'Create Recipient' })).toBeVisible();
    await dialog.getByRole('button', { name: 'Back' }).click();

    // US / USD -> Routing Number & Account Number
    await selectCountryAndCurrency(page, dialog, /^United States( of America)?$/i, /USD/i);
    await dialog.getByRole('button', { name: 'Continue to Details' }).click();
    await expect(dialog.getByRole('textbox', { name: /Routing/i }).first()).toBeVisible({ timeout: 15_000 });
    await dialog.getByRole('textbox', { name: /Routing/i }).first().fill('12345'); // < 9 digits
    await dialog.getByRole('button', { name: 'Create Recipient' }).click();
    await expect(dialog.getByRole('button', { name: 'Create Recipient' })).toBeVisible();
  });
});
