# OrangeHRM Playwright + TypeScript (Page Object Model)

UI automation for the [OrangeHRM demo](https://opensource-demo.orangehrmlive.com/web/index.php/auth/login),
built with Playwright Test and TypeScript using the Page Object Model.

## Quick start

```bash
npm ci
npx playwright install --with-deps chromium
cp .env.example .env        # optional: defaults point at the public demo
npm run test:smoke
npm run report              # open the HTML report
```

## Suites

| Command | Tag | Purpose |
| --- | --- | --- |
| `npm run test:smoke` | `@smoke` | Critical path, ~1 min: is the build alive? |
| `npm run test:sanity` | `@sanity` | Key functional check per module after a change |
| `npm run test:regression` | `@regression` | Full suite (every test carries this tag) |
| `npm run test:e2e` | `@e2e` | Multi-step business flows |
| `npm run test:cross-browser` | `@smoke` | Smoke on Chromium, Firefox and WebKit |

Run one module: `npx playwright test --grep @pim`. Combine: `--grep "@sanity.*@admin"`.

## Layout

```
src/
  config/env.ts          environment values (.env / CI variables)
  constants/             routes, suite tags
  components/            shared UI parts: SidebarMenu, TopBar, Toast, DataTable
  pages/                 page objects (BasePage + one class per screen)
  fixtures/index.ts      custom `test` that injects page objects
  data/                  test data and types
  utils/dataFactory.ts   unique test data builders
tests/
  setup/auth.setup.ts    logs in once, saves session to .auth/admin.json
  <module>/*.spec.ts     specs, tagged by suite and module
Jenkinsfile              Jenkins pipeline (parameterised by SUITE / BROWSER)
.gitlab-ci.yml           GitLab pipeline (smoke on push, regression on schedule)
```

Reports are written to `reports/html`, `reports/junit/results.xml` and `reports/json/results.json`.
