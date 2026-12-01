import { expect, test, type Locator, type Page } from '@playwright/test';

/**
 * Selects an option from a shadcn/cmdk combobox:
 * tries `preferred` first if provided, otherwise falls back to the first available option
 * (excluding "All" / empty placeholders).
 * Returns the selected option's text.
 */
export async function selectDynamicOption(
  page: Page,
  combobox: Locator,
  preferred?: string | RegExp
): Promise<string> {
  await combobox.click();
  const options = page.getByRole('option');
  await expect(options.first()).toBeVisible({ timeout: 10_000 });

  if (preferred) {
    const match = options.filter({ hasText: preferred }).first();
    if (await match.isVisible().catch(() => false)) {
      const text = (await match.innerText()).trim();
      await match.click();
      return text;
    }
  }

  const count = await options.count();
  for (let i = 0; i < count; i++) {
    const opt = options.nth(i);
    const text = (await opt.innerText()).trim();
    if (text && !/^All(\s|$)/i.test(text)) {
      await opt.click();
      return text;
    }
  }

  const fallback = options.first();
  const text = (await fallback.innerText()).trim();
  await fallback.click();
  return text;
}

/**
 * Checks whether a UI feature/button/tab is visible for the current user's privileges.
 * If not visible within `timeoutMs`, skips the test cleanly with `reason`.
 */
export async function requireVisibleOrSkip(
  locator: Locator,
  reason: string,
  timeoutMs = 8_000
): Promise<boolean> {
  const visible = await locator.isVisible({ timeout: timeoutMs }).catch(() => false);
  if (!visible) {
    test.skip(true, reason);
    return false;
  }
  return true;
}
