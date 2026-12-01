import { test, expect } from '@playwright/test';
import { formatFailureReason } from './excelReporter.js';

test('failure reason includes locator details and excludes stack frames', () => {
  const reason = formatFailureReason(
    'Error: expect(locator).toBeVisible() failed\n' +
      'Locator: getByRole("button", { name: "Submit" })\n' +
      'Expected: visible\n' +
      'Error: element(s) not found\n' +
      '    at C:\\tests\\example.spec.ts:12:3'
  );

  expect(reason).toContain('expect(locator).toBeVisible() failed');
  expect(reason).toContain('getByRole("button", { name: "Submit" })');
  expect(reason).toContain('element(s) not found');
  expect(reason).not.toContain('at C:\\tests\\example.spec.ts');
});
