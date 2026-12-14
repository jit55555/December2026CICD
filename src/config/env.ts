import * as dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../../.env'), quiet: true });

/** Central place for every environment-dependent value. Defaults point at the public demo. */
export const env = {
  baseUrl: process.env.BASE_URL ?? 'https://opensource-demo.orangehrmlive.com',
  adminUsername: process.env.ADMIN_USERNAME ?? 'Admin',
  adminPassword: process.env.ADMIN_PASSWORD ?? 'admin123',
  headless: (process.env.HEADLESS ?? 'true') !== 'false',
  workers: process.env.WORKERS ? Number(process.env.WORKERS) : undefined,
  isCI: !!process.env.CI,
} as const;

/** All app routes live under /web/index.php. */
export const APP_ROOT = '/web/index.php';
