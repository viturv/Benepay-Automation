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

  test('TC_LOGIN_020: MFA challenge rejects an invalid OTP', async ({ page }) => {
    const cognito = await mockTotpChallenge(page, 'The OTP code is invalid.');
    await submitMockLogin(page);
    const codeInput = await waitForMfaChallenge(page);

    await codeInput.fill('123456');
    await page.getByRole('button', { name: 'Confirm' }).click();

    await expect(page.getByText(/OTP code is invalid/i)).toBeVisible({ timeout: 15_000 });
    expect(cognito.submittedCodes).toEqual(['123456']);
  });

  test('TC_LOGIN_021: MFA challenge requires an OTP', async ({ page }) => {
    const cognito = await mockTotpChallenge(page, 'The OTP code is invalid.');
    await submitMockLogin(page);
    await waitForMfaChallenge(page);

    const confirmButton = page.getByRole('button', { name: 'Confirm' });
    if (await confirmButton.isEnabled()) {
      await confirmButton.click();
    }

    expect(cognito.submittedCodes).toEqual([]);
    await expect(page.getByRole('textbox', { name: /Code/i })).toBeVisible();
  });

  test('TC_LOGIN_022: MFA challenge rejects an expired OTP', async ({ page }) => {
    const cognito = await mockTotpChallenge(page, 'The OTP code has expired.');
    await submitMockLogin(page);
    const codeInput = await waitForMfaChallenge(page);

    await codeInput.fill('234567');
    await page.getByRole('button', { name: 'Confirm' }).click();

    await expect(page.getByText(/OTP code has expired/i)).toBeVisible({ timeout: 15_000 });
    expect(cognito.submittedCodes).toEqual(['234567']);
  });

  test('TC_LOGIN_023: MFA challenge rejects a reused OTP', async ({ page }) => {
    const cognito = await mockTotpChallenge(page, 'The OTP code has already been used.');
    await submitMockLogin(page);
    const codeInput = await waitForMfaChallenge(page);

    await codeInput.fill('345678');
    await page.getByRole('button', { name: 'Confirm' }).click();

    await expect(page.getByText(/OTP code has already been used/i)).toBeVisible({ timeout: 15_000 });
    expect(cognito.submittedCodes).toEqual(['345678']);
  });

  test('TC_LOGIN_024: Locked account sign-in displays the Cognito lockout error', async ({ page }) => {
    await mockCognitoLockout(page);
    await submitMockLogin(page);

    await expect(page.getByText(/account is locked|password attempts exceeded|too many failed attempts/i))
      .toBeVisible({ timeout: 15_000 });
  });

  test('TC_LOGIN_025: Disabled account sign-in displays the Cognito error', async ({ page }) => {
    await mockCognitoDisabledAccount(page);
    await submitMockLogin(page);

    await expect(page.getByText(/user is disabled|account is disabled/i))
      .toBeVisible({ timeout: 15_000 });
  });
});

async function submitMockLogin(page: Page) {
  await openLoginPage(page);
  await page.getByPlaceholder('Username').fill('automation@example.invalid');
  await page.getByPlaceholder('Password').fill('AutomationTest@123');
  await page.getByRole('button', { name: 'Sign in' }).click();
}

async function waitForMfaChallenge(page: Page) {
  const codeInput = page.getByRole('textbox', { name: /Code/i });
  await expect(codeInput).toBeVisible({ timeout: 15_000 });
  return codeInput;
}

function cognitoHeaders(page: Page) {
  return {
    'access-control-allow-origin': new URL(BASE_URL).origin,
    'access-control-allow-headers': '*',
    'access-control-allow-methods': 'POST,OPTIONS',
    'content-type': 'application/x-amz-json-1.1',
  };
}

async function mockTotpChallenge(page: Page, responseMessage: string) {
  const submittedCodes: string[] = [];

  await page.route(/cognito-idp\.[^/]+\.amazonaws\.com/, async (route) => {
    const request = route.request();
    const target = request.headers()['x-amz-target'] || '';
    if (request.method() === 'OPTIONS') {
      await route.fulfill({ status: 204, headers: cognitoHeaders(page) });
      return;
    }

    if (target.endsWith('.InitiateAuth')) {
      await route.fulfill({
        status: 200,
        headers: cognitoHeaders(page),
        body: JSON.stringify({
          ChallengeName: 'SOFTWARE_TOKEN_MFA',
          Session: 'automation-mfa-session',
          ChallengeParameters: {
            USER_ID_FOR_SRP: 'automation-user',
          },
        }),
      });
      return;
    }

    if (target.endsWith('.RespondToAuthChallenge')) {
      const body = JSON.parse(request.postData() || '{}');
      const responses = body.ChallengeResponses || {};
      submittedCodes.push(
        responses.SOFTWARE_TOKEN_MFA_CODE || responses.SMS_MFA_CODE || ''
      );
      await route.fulfill({
        status: 400,
        headers: {
          ...cognitoHeaders(page),
          'x-amzn-errortype': 'CodeMismatchException:',
        },
        body: JSON.stringify({
          __type: 'CodeMismatchException',
          message: responseMessage,
        }),
      });
      return;
    }

    await route.continue();
  });

  return { submittedCodes };
}

async function mockCognitoLockout(page: Page) {
  await page.route(/cognito-idp\.[^/]+\.amazonaws\.com/, async (route) => {
    const request = route.request();
    const target = request.headers()['x-amz-target'] || '';

    if (request.method() === 'OPTIONS') {
      await route.fulfill({ status: 204, headers: cognitoHeaders(page) });
      return;
    }

    if (target.endsWith('.InitiateAuth')) {
      await route.fulfill({
        status: 400,
        headers: {
          ...cognitoHeaders(page),
          'x-amzn-errortype': 'NotAuthorizedException:',
        },
        body: JSON.stringify({
          __type: 'NotAuthorizedException',
          message: 'Password attempts exceeded. Account is locked.',
        }),
      });
      return;
    }

    await route.continue();
  });
}

async function mockCognitoDisabledAccount(page: Page) {
  await page.route(/cognito-idp\.[^/]+\.amazonaws\.com/, async (route) => {
    const request = route.request();
    const target = request.headers()['x-amz-target'] || '';

    if (request.method() === 'OPTIONS') {
      await route.fulfill({ status: 204, headers: cognitoHeaders(page) });
      return;
    }

    if (target.endsWith('.InitiateAuth')) {
      await route.fulfill({
        status: 400,
        headers: {
          ...cognitoHeaders(page),
          'x-amzn-errortype': 'NotAuthorizedException:',
        },
        body: JSON.stringify({
          __type: 'NotAuthorizedException',
          message: 'User is disabled.',
        }),
      });
      return;
    }

    await route.continue();
  });
}
