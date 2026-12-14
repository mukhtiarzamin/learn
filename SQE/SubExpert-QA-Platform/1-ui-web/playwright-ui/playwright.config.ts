import { defineConfig, devices } from '@playwright/test';
import './core/config/env'; // loads .env so process.env is filled before tests start

export default defineConfig({
  testDir: './tests',

  // Generous-but-sane timeouts for a hosted demo site
  timeout: 30_000,
  expect: { timeout: 7_000 },

  // One test at a time: several failed logins in parallel can lock the account
  fullyParallel: false,
  workers: 1,
  retries: 0,

  // Output folders follow the teacher's "reports/" layout (git-ignored)
  outputDir: 'reports/test-results',
  reporter: [['list'], ['html', { outputFolder: 'reports/html', open: 'never' }]],

  use: {
    baseURL: process.env.BASE_URL || 'https://demo.subexpert.com',
    actionTimeout: 10_000,
    navigationTimeout: 20_000,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
  },

  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
