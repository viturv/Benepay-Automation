import {test as base, expect} from '@playwright/test';
import * as fs from 'fs';
import { ADMIN_AUTH_FILE, BASE_URL } from './config.js';
import type { Page } from 'playwright';

async function injectSessionStorage(page: Page) {
  if (!fs.existsSync(ADMIN_AUTH_FILE)) {
    throw new Error(
      `Admin auth file not found: ${ADMIN_AUTH_FILE}. Run tests/LoginPage/SuccessFullLogin.spec.ts for ${BASE_URL}.`
    );
  }

  const auth = JSON.parse(fs.readFileSync(ADMIN_AUTH_FILE, 'utf-8'));
  const sessionData: Record<string, string> = auth.sessionStorage ?? {};

  if (Object.keys(sessionData).length === 0) {
    throw new Error(
      'Admin auth file contains no sessionStorage data'
    );
  }

  await page.goto(BASE_URL);

  await page.evaluate((data) => {
    for (const [key, value] of Object.entries(data)) {
      sessionStorage.setItem(key, value);
    }
  }, sessionData);
}

export const test = base.extend({
  page: async ({ page }, use) => {
    await injectSessionStorage(page);
    await use(page);
  },
});

export { expect } from '@playwright/test';