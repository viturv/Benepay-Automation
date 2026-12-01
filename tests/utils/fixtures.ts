import { test as base, expect } from '@playwright/test';
import type { Page } from '@playwright/test';
import * as fs from 'fs';
import { ADMIN_AUTH_FILE, BASE_URL } from './config.js';

async function injectSessionStorage(page: Page) {
  if (!fs.existsSync(ADMIN_AUTH_FILE)) {
    throw new Error(
      `Admin auth file not found: ${ADMIN_AUTH_FILE}. Run tests/LoginPage/SuccessFullLogin.spec.ts for ${BASE_URL}.`
    );
  }

  const auth = JSON.parse(fs.readFileSync(ADMIN_AUTH_FILE, 'utf-8'));
  const sessionData: Record<string, string> = auth.sessionStorage ?? {};

  if (Object.keys(sessionData).length === 0) {
    console.warn('⚠️  auth.json has no sessionStorage data. Re-run saveSession.ts');
    return;
  }

  // Navigate to the origin first so sessionStorage can be set on the right domain
  await page.goto(BASE_URL);

  // Inject all sessionStorage keys
  await page.evaluate((data) => {
    for (const [key, value] of Object.entries(data)) {
      sessionStorage.setItem(key, value);
    }
  }, sessionData);
}

// Export a custom `test` with session pre-injected
export const test = base.extend<{ authenticatedPage: Page }>({
  // Override the default `page` fixture to auto-inject session
  page: async ({ page }, use) => {
    await injectSessionStorage(page);
    await use(page);
  },
});

export { expect } from '@playwright/test';