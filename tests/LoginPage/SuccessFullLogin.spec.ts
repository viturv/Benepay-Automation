import { test, expect } from '@playwright/test';
import { login } from '../utils/login.js';


test("SuccesfullLogin", async ({ page }) => {

  await login(page);
  await expect(page.getByText('EPIC', { exact: true }).first()).toBeVisible();


});



