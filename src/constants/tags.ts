/**
 * Suite tags. A test can carry several: e.g. a smoke test is also part of regression.
 *   @smoke      - few, fast, critical-path checks: "is the build alive?" (every commit / deploy)
 *   @sanity     - focused functional checks per module after a fix or minor change
 *   @regression - the full suite: every test carries it (nightly / before release)
 *   @e2e        - multi-module business flows (create -> verify -> delete)
 * Module tags let you run one area: npx playwright test --grep @pim
 */
export const Tag = {
  SMOKE: '@smoke',
  SANITY: '@sanity',
  REGRESSION: '@regression',
  E2E: '@e2e',
  // modules
  AUTH: '@auth',
  DASHBOARD: '@dashboard',
  NAVIGATION: '@navigation',
  PIM: '@pim',
  ADMIN: '@admin',
  LEAVE: '@leave',
  MY_INFO: '@myinfo',
  DIRECTORY: '@directory',
} as const;
