import { defineConfig, devices } from '@playwright/test';

/** Runs against the built site. */
export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  workers: process.env.CI ? 2 : 4,
  timeout: 20_000,
  reporter: 'line',
  use: {
    ...devices['Desktop Chrome'],
    channel: process.env.CI ? undefined : 'chrome',
    baseURL: 'http://127.0.0.1:4322',
  },
  webServer: {
    command: 'pnpm run preview',
    url: 'http://127.0.0.1:4322',
    reuseExistingServer: !process.env.CI,
  },
});
