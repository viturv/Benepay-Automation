// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  testIgnore: [
    '**/IntegrationLogsPage/**',
    '**/*DatabaseDump*.spec.ts',
    '**/*DbDump*.spec.ts',
    '**/*DBDump*.spec.ts',
  ],
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1,
    reporter: [
  ['list'],
  ['html', {
      open: 'never',
      outputFolder: 'playwright-report'
  }], 
  ['json', {
      outputFile: 'test-results/results.json'
  }],
  ['./tests/utils/excelReporter.ts']
],
  use: {
    trace: 'on-first-retry',
    headless: true,
    // No storageState here — sessionStorage is injected via fixtures.ts
  },

  projects: [
    {
      name: 'chrome-persistent',
      use: {
        ...devices['Desktop Chrome'],
        channel: 'chrome',
      },
    },
  ],
});