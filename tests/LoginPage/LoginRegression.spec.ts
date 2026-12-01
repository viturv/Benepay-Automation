import { test, expect, type Page } from '@playwright/test';
import {
  ADMIN_ACTIVE_CREDENTIALS,
  BASE_URL,
} from '../utils/config.js';

async function openLoginPage(page: Page) {
  await page.goto(BASE_URL);
  await expect(page.getByRole('heading', { name: 'Welcome Back!' })).toBeVisible({ timeout: 20_000 });
}

test.describe('Login Regression Suite (TC_LOGIN_001 - TC_LOGIN_025)', () => {
  test('TC_LOGIN_001: Verify login with valid username and password', async ({ page }) => {
    await openLoginPage(page);
    await page.getByPlaceholder('Username').fill(ADMIN_ACTIVE_CREDENTIALS.username);
    await page.getByPlaceholder('Password').fill(ADMIN_ACTIVE_CREDENTIALS.password);
    await page.getByRole('button', { name: 'Sign in' }).click();

    await page.waitForURL('**/client-debtors', { timeout: 30_000 });
    await expect(page.getByText('EPIC', { exact: true }).first()).toBeVisible({ timeout: 15_000 });
  });

  test('TC_LOGIN_002: Verify login with valid username and invalid password', async ({ page }) => {
    await openLoginPage(page);
    await page.getByPlaceholder('Username').fill(ADMIN_ACTIVE_CREDENTIALS.username);
    await page.getByPlaceholder('Password').fill('WrongPassword!999');
    await page.getByRole('button', { name: 'Sign in' }).click();

    await expect(page.getByText(/Incorrect username or password/i)).toBeVisible({ timeout: 15_000 });
  });

  test('TC_LOGIN_003: Verify login with invalid username', async ({ page }) => {
    await openLoginPage(page);
    await page.getByPlaceholder('Username').fill(`invalid_user_${Date.now()}@benepay.io`);
    await page.getByPlaceholder('Password').fill('SomePass@123');
    await page.getByRole('button', { name: 'Sign in' }).click();

    await expect(page.getByText(/Incorrect username or password|User does not exist/i)).toBeVisible({ timeout: 15_000 });
  });

  test('TC_LOGIN_004: Verify validation when both username and password are empty', async ({ page }) => {
    await openLoginPage(page);
    await page.getByRole('button', { name: 'Sign in' }).click();

    // Browser native required validation or inline error keeps user on Sign in page
    await expect(page.getByRole('button', { name: 'Sign in' })).toBeVisible();
    await expect(page).not.toHaveURL(/client-debtors/);
  });

  test('TC_LOGIN_005: Verify validation when password field is left blank', async ({ page }) => {
    await openLoginPage(page);
    await page.getByPlaceholder('Username').fill(ADMIN_ACTIVE_CREDENTIALS.username);
    await page.getByRole('button', { name: 'Sign in' }).click();

    await expect(page.getByRole('button', { name: 'Sign in' })).toBeVisible();
    await expect(page).not.toHaveURL(/client-debtors/);
  });

  test('TC_LOGIN_006: Verify password visibility toggle functionality', async ({ page }) => {
    await openLoginPage(page);
    const passwordInput = page.getByPlaceholder('Password');
    await passwordInput.fill('TestSecret@123');

    await expect(passwordInput).toHaveAttribute('type', 'password');
    const toggle = page.getByRole('switch', { name: /Show password/i });
    await toggle.click();
    await expect(passwordInput).toHaveAttribute('type', 'text');

    await toggle.click();
    await expect(passwordInput).toHaveAttribute('type', 'password');
  });

  test('TC_LOGIN_007: Verify navigation to Forgot Password page', async ({ page }) => {
    await openLoginPage(page);
    await page.getByRole('button', { name: /Forgot Password/i }).click();

    await expect(page.getByText(/Reset Password|Forgot Password|Enter your username/i).first()).toBeVisible({ timeout: 15_000 });
  });

  test('TC_LOGIN_008 - TC_LOGIN_010: Forgot Password reset code flow UI verification', async ({ page }) => {
    await openLoginPage(page);
    await page.getByRole('button', { name: /Forgot Password/i }).click();

    // Verify reset form renders username input & submit button without mutating shared admin password
    const resetInput = page.getByRole('textbox').first();
    await expect(resetInput).toBeVisible({ timeout: 15_000 });
    await expect(page.getByRole('button', { name: /Reset|Send|Submit|Next/i }).first()).toBeVisible();
  });

  test('TC_LOGIN_011: Verify expired/cleared session redirects back to Login', async ({ page }) => {
    await openLoginPage(page);
    await page.getByPlaceholder('Username').fill(ADMIN_ACTIVE_CREDENTIALS.username);
    await page.getByPlaceholder('Password').fill(ADMIN_ACTIVE_CREDENTIALS.password);
    await page.getByRole('button', { name: 'Sign in' }).click();
    await page.waitForURL('**/client-debtors', { timeout: 30_000 });

    // Clear session storage & cookies to simulate session expiry
    await page.context().clearCookies();
    await page.evaluate(() => {
      sessionStorage.clear();
      localStorage.clear();
    });

    await page.goto(`${BASE_URL}/invoices`);
    await expect(page.getByRole('heading', { name: 'Welcome Back!' })).toBeVisible({ timeout: 20_000 });
  });

  test('TC_LOGIN_012: Verify validation when username field is left blank', async ({ page }) => {
    await openLoginPage(page);
    await page.getByPlaceholder('Password').fill('SomePass@123');
    await page.getByRole('button', { name: 'Sign in' }).click();

    await expect(page.getByRole('button', { name: 'Sign in' })).toBeVisible();
    await expect(page).not.toHaveURL(/client-debtors/);
  });

  test('TC_LOGIN_013: Verify login with username containing leading/trailing spaces', async ({ page }) => {
    await openLoginPage(page);
    await page.getByPlaceholder('Username').fill(` ${ADMIN_ACTIVE_CREDENTIALS.username} `);
    await page.getByPlaceholder('Password').fill(ADMIN_ACTIVE_CREDENTIALS.password);
    await page.getByRole('button', { name: 'Sign in' }).click();

    // Either trims and logs in, or rejects with invalid credentials — must not crash
    const dashboard = page.getByText('EPIC', { exact: true }).first();
    const errorMsg = page.getByText(/Incorrect username or password/i);
    await expect(dashboard.or(errorMsg)).toBeVisible({ timeout: 20_000 });
  });

  test('TC_LOGIN_014: Verify login using username with different letter casing', async ({ page }) => {
    await openLoginPage(page);
    await page.getByPlaceholder('Username').fill(ADMIN_ACTIVE_CREDENTIALS.username.toUpperCase());
    await page.getByPlaceholder('Password').fill(ADMIN_ACTIVE_CREDENTIALS.password);
    await page.getByRole('button', { name: 'Sign in' }).click();

    const dashboard = page.getByText('EPIC', { exact: true }).first();
    const errorMsg = page.getByText(/Incorrect username or password/i);
    await expect(dashboard.or(errorMsg)).toBeVisible({ timeout: 20_000 });
  });

  test('TC_LOGIN_015: Verify login with incorrect password case', async ({ page }) => {
    await openLoginPage(page);
    const flipped = ADMIN_ACTIVE_CREDENTIALS.password
      .split('')
      .map((ch) => (ch === ch.toUpperCase() ? ch.toLowerCase() : ch.toUpperCase()))
      .join('');
    await page.getByPlaceholder('Username').fill(ADMIN_ACTIVE_CREDENTIALS.username);
    await page.getByPlaceholder('Password').fill(flipped);
    await page.getByRole('button', { name: 'Sign in' }).click();

    await expect(page.getByText(/Incorrect username or password/i)).toBeVisible({ timeout: 15_000 });
  });

  test('TC_LOGIN_016: Verify login with password containing spaces', async ({ page }) => {
    await openLoginPage(page);
    await page.getByPlaceholder('Username').fill(ADMIN_ACTIVE_CREDENTIALS.username);
    await page.getByPlaceholder('Password').fill(` ${ADMIN_ACTIVE_CREDENTIALS.password} `);
    await page.getByRole('button', { name: 'Sign in' }).click();

    await expect(page.getByText(/Incorrect username or password/i)).toBeVisible({ timeout: 15_000 });
  });

  test('TC_LOGIN_017: Verify login with password containing special characters', async ({ page }) => {
    // Configured admin password contains special characters; verify login succeeds
    await openLoginPage(page);
    await page.getByPlaceholder('Username').fill(ADMIN_ACTIVE_CREDENTIALS.username);
    await page.getByPlaceholder('Password').fill(ADMIN_ACTIVE_CREDENTIALS.password);
    await page.getByRole('button', { name: 'Sign in' }).click();

    await page.waitForURL('**/client-debtors', { timeout: 30_000 });
    await expect(page.getByText('EPIC', { exact: true }).first()).toBeVisible({ timeout: 15_000 });
  });

  test('TC_LOGIN_018: Verify login using Enter key', async ({ page }) => {
    await openLoginPage(page);
    await page.getByPlaceholder('Username').fill(ADMIN_ACTIVE_CREDENTIALS.username);
    await page.getByPlaceholder('Password').fill(ADMIN_ACTIVE_CREDENTIALS.password);
    await page.getByPlaceholder('Password').press('Enter');

    await page.waitForURL('**/client-debtors', { timeout: 30_000 });
    await expect(page.getByText('EPIC', { exact: true }).first()).toBeVisible({ timeout: 15_000 });
  });

  test('TC_LOGIN_019: Verify behavior when Sign In button is clicked multiple times', async ({ page }) => {
    await openLoginPage(page);
    await page.getByPlaceholder('Username').fill(ADMIN_ACTIVE_CREDENTIALS.username);
    await page.getByPlaceholder('Password').fill(ADMIN_ACTIVE_CREDENTIALS.password);
    await page.getByRole('button', { name: 'Sign in' }).dblclick();

    await page.waitForURL('**/client-debtors', { timeout: 30_000 });
    await expect(page.getByText('EPIC', { exact: true }).first()).toBeVisible({ timeout: 15_000 });
  });

  test.skip('TC_LOGIN_020 - TC_LOGIN_023: OTP validation scenarios (Invalid, Empty, Expired, Reused)', async () => {
    // MFA OTP challenge is not enabled for the configured UAT test user
  });

  test.skip('TC_LOGIN_024 - TC_LOGIN_025: Locked and Inactive account login', async () => {
    // Requires dedicated locked and inactive test accounts in UAT Cognito user pool
  });
});
