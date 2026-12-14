import { defineConfig, devices } from '@playwright/test';
import { env } from './src/config/env';
import { AUTH_FILE } from './src/constants/routes';

/**
 * Projects:
 *  - chromium / firefox / webkit : run the specs reusing the saved session
 *  - setup     : logs in once as Admin and saves the session to .auth/admin.json (runs first as a dependency)
 * Suites are chosen with tags: --grep @smoke | @sanity | @regression | @e2e
 */
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: env.isCI,
  retries: env.isCI ? 2 : 1, // the public demo is shared and sometimes slow
  workers: env.workers ?? (env.isCI ? 2 : undefined),
  timeout: 60_000,
  expect: { timeout: 15_000 },
  outputDir: 'test-results',
  reporter: [
    ['list'],
    ['html', { outputFolder: 'reports/html', open: 'never' }],
    ['junit', { outputFile: 'reports/junit/results.xml' }],
    ['json', { outputFile: 'reports/json/results.json' }],
  ],
  use: {
    baseURL: env.baseUrl,
    headless: env.headless,
    viewport: { width: 1440, height: 900 },
    actionTimeout: 15_000,
    navigationTimeout: 45_000,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 }, storageState: AUTH_FILE },
      dependencies: ['setup'],
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'], viewport: { width: 1440, height: 900 }, storageState: AUTH_FILE },
      dependencies: ['setup'],
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'], viewport: { width: 1440, height: 900 }, storageState: AUTH_FILE },
      dependencies: ['setup'],
    },
    // Kept last: the VS Code Playwright extension enables the first project by default.
    // It still runs first because every browser project depends on it.
    { name: 'setup', testMatch: /.*\.setup\.ts/ },
  ],
});
