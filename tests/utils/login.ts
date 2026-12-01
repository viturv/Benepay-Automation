import { errors, Page } from '@playwright/test';
import { generateOTP } from './otp.js';
import fs from 'fs';
import 'dotenv/config';
import {
  BASE_URL,
  ADMIN_ACTIVE_CREDENTIALS,
  APPROVER_ACTIVE_CREDENTIALS,
  MFA,
  AUTH_FILES
} from './config.js';

export async function login(page: Page) {
  // --- Admin Login ---
  await page.goto(BASE_URL);

  await page.getByPlaceholder('Username')
    .fill(ADMIN_ACTIVE_CREDENTIALS.username); // From config

  await page.getByPlaceholder('Password')
    .fill(ADMIN_ACTIVE_CREDENTIALS.password); // From config

  await page.getByRole('button', { name: 'Sign in' }).click();

  await completeMfaIfRequired(page, MFA.admin);

  // WAIT FOR DASHBOARD
  await page.waitForURL('**/client-debtors');

  // Wait for admin tokens in sessionStorage
  await page.waitForFunction(() => {
    for (let i = 0; i < sessionStorage.length; i++) {
      const key = sessionStorage.key(i);
      if (key && (key.includes('accessToken') || key === 'clientJwt')) {
        return true;
      }
    }
    return false;
  }, { timeout: 20000 });

  // Extract admin session storage
  const adminSessionData = await page.evaluate(() => {
    const data: Record<string, string> = {};
    for (let i = 0; i < sessionStorage.length; i++) {
      const key = sessionStorage.key(i)!;
      data[key] = sessionStorage.getItem(key)!;
    }
    return data;
  });

  const adminLocalStorageData = await page.evaluate(() => {
    const data: Record<string, string> = {};
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i)!;
      data[key] = localStorage.getItem(key)!;
    }
    return data;
  });

  const adminStorageState = await page.context().storageState();

  const adminOutput = {
    sessionStorage: adminSessionData,
    localStorage: adminLocalStorageData,
    cookies: adminStorageState.cookies,
    origins: adminStorageState.origins,
  };

  fs.writeFileSync(
    AUTH_FILES.admin,
    JSON.stringify(adminOutput, null, 2)
  );

  console.log('\n✅ Admin session captured');


  // --- Approver Login ---

  await page.context().clearCookies();

  await page.evaluate(() => {
    sessionStorage.clear();
    localStorage.clear();
  });
  await page.goto(BASE_URL);

  await page.getByPlaceholder('Username')
    .fill(APPROVER_ACTIVE_CREDENTIALS.username); // From config

  await page.getByPlaceholder('Password')
    .fill(APPROVER_ACTIVE_CREDENTIALS.password); // From config

  await page.getByRole('button', { name: 'Sign in' }).click();
  await completeMfaIfRequired(page, MFA.APPROVER);

  const changePwdHeading = page.getByRole('heading', { name: 'Change Password' });
  const dashboardUrlPromise = page.waitForURL(/\/(client-debtors|user-profile|approvals|insights)/, { timeout: 30_000 });
  const changePwdPromise = changePwdHeading.waitFor({ state: 'visible', timeout: 10_000 }).catch(() => null);

  await Promise.race([dashboardUrlPromise, changePwdPromise]);

  if (await changePwdHeading.isVisible().catch(() => false)) {
    await page.getByPlaceholder('Enter your Password').fill(APPROVER_ACTIVE_CREDENTIALS.password);
    await page.getByPlaceholder('Please confirm your Password').fill(APPROVER_ACTIVE_CREDENTIALS.password);
    await page.getByRole('button', { name: 'Change Password' }).click();
    await page.waitForURL(/\/(client-debtors|user-profile|approvals|insights)/, { timeout: 30_000 });
  }

  // WAIT FOR DASHBOARD
  await page.waitForURL(/\/(client-debtors|user-profile|approvals|insights)/, { timeout: 30_000 });

  // Wait for approver tokens in sessionStorage
  await page.waitForFunction(() => {
    for (let i = 0; i < sessionStorage.length; i++) {
      const key = sessionStorage.key(i);
      if (key && (key.includes('accessToken') || key === 'clientJwt')) {
        return true;
      }
    }
    return false;
  }, { timeout: 20000 });

  // Extract approver session storage
  const approverSessionData = await page.evaluate(() => {
    const data: Record<string, string> = {};
    for (let i = 0; i < sessionStorage.length; i++) {
      const key = sessionStorage.key(i)!;
      data[key] = sessionStorage.getItem(key)!;
    }
    return data;
  });

  const approverLocalStorageData = await page.evaluate(() => {
    const data: Record<string, string> = {};
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i)!;
      data[key] = localStorage.getItem(key)!;
    }
    return data;
  });

  const approverStorageState = await page.context().storageState();

  const approverOutput = {
    sessionStorage: approverSessionData,
    localStorage: approverLocalStorageData,
    cookies: approverStorageState.cookies,
    origins: approverStorageState.origins,
  };

  fs.writeFileSync(
    AUTH_FILES.approver,
    JSON.stringify(approverOutput, null, 2)
  );

  console.log('\n✅ Approver session captured');
}

async function completeMfaIfRequired(page: Page, secret: string): Promise<void> {
  const codeInput = page.getByRole('textbox', { name: /code/i }).first();

  try {
    await codeInput.waitFor({ state: 'visible', timeout: 3_000 });
  } catch (error) {
    if (error instanceof errors.TimeoutError) {
      return;
    }
    throw error;
  }

  if (!secret) {
    throw new Error('MFA challenge is active, but the matching MFA secret is not configured.');
  }

  await codeInput.fill(generateOTP(secret));
  await page.getByRole('button', { name: /confirm|verify/i }).click();
}