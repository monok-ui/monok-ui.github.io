import { defineConfig, devices } from '@playwright/test';

/** Runs against the built site. */
/** Set `PORT` to test two copies at once. */
const port = Number(process.env.PORT ?? 4322);
const origin = `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  workers: process.env.CI ? 2 : 4,
  timeout: 20_000,
  reporter: 'line',
  use: {
    ...devices['Desktop Chrome'],
    channel: process.env.CI ? undefined : 'chrome',
    baseURL: origin,
  },
  webServer: {
    command: `pnpm exec astro preview --host 127.0.0.1 --port ${port}`,
    url: origin,
    reuseExistingServer: !process.env.CI,
  },
});
