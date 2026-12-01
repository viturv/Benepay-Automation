import { expect, type Locator, type Page } from '@playwright/test';

/**
 * Selects an available option from a shadcn/cmdk combobox, preferring a matching
 * option when provided and never selecting placeholders or disabled options.
 * Returns the selected option's text.
 */
export async function selectDynamicOption(
  page: Page,
  combobox: Locator,
  preferred?: string | RegExp
): Promise<string> {
  await combobox.click();
  const listbox = page.getByRole('listbox').last();
  await expect(listbox).toBeVisible({ timeout: 10_000 });
  const options = listbox.getByRole('option');
  const count = await options.count();
  const available: Array<{ option: Locator; text: string }> = [];

  for (let i = 0; i < count; i++) {
    const opt = options.nth(i);
    const text = (await opt.innerText()).trim();
    if (!isPlaceholderOption(text) && await opt.isEnabled()) {
      available.push({ option: opt, text });
    }
  }

  if (preferred) {
    const match = available.find(({ text }) => {
      if (typeof preferred === 'string') {
        return text.includes(preferred);
      }

      preferred.lastIndex = 0;
      return preferred.test(text);
    });

    if (match) {
      await match.option.click();
      return match.text;
    }
  }

  if (available.length === 0) {
    const content = (await listbox.innerText()).trim();
    throw new Error(
      `No selectable options found in combobox${
        preferred ? ` matching ${String(preferred)}` : ''
      }.${content ? ` Listbox content: ${content}` : ''}`
    );
  }

  await available[0].option.click();
  return available[0].text;
}

function isPlaceholderOption(text: string): boolean {
  return (
    !text ||
    /^(?:all\b.*|select\b.*|choose\b.*|no\b.*\b(?:found|available|options?|results?|accounts?)\b.*)$/i.test(text)
  );
}

/**
 * Waits for a required UI element and fails with the supplied context if it is unavailable.
 */
export async function requireVisible(
  locator: Locator,
  reason: string,
  timeoutMs = 8_000
): Promise<void> {
  await expect(locator, reason).toBeVisible({ timeout: timeoutMs });
}
