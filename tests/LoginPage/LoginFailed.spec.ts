import { test, expect } from '@playwright/test';
import 'dotenv/config';
import { BASE_URL } from '../utils/config.js';

test('rejects invalid login credentials', async ({ page }) => {
  await page.goto(BASE_URL);
  await page.getByPlaceholder('Username').fill(`invalid-${Date.now()}@example.invalid`);
  await page.getByPlaceholder('Password').fill(`invalid-${Date.now()}`);
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page.getByText(/Incorrect username or password/i)).toBeVisible({
    timeout: 10_000,
  });
});