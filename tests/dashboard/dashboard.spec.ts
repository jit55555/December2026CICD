import { test, expect } from '../../src/fixtures';
import { Tag } from '../../src/constants/tags';
import { DASHBOARD_WIDGETS } from '../../src/pages';

test.describe('Dashboard', { tag: [Tag.DASHBOARD] }, () => {
  test.beforeEach(async ({ dashboardPage }) => {
    await dashboardPage.open();
  });

  test('dashboard loads for a logged-in admin', { tag: [Tag.SMOKE, Tag.REGRESSION] }, async ({ dashboardPage }) => {
    await dashboardPage.topBar.expectTitle('Dashboard');
    await expect(dashboardPage.topBar.userName).not.toBeEmpty();
    await dashboardPage.sidebar.expectVisible();
  });

  test('all dashboard widgets are shown', { tag: [Tag.SANITY, Tag.REGRESSION] }, async ({ dashboardPage }) => {
    for (const name of DASHBOARD_WIDGETS) {
      await expect.soft(dashboardPage.widget(name), `widget "${name}"`).toBeVisible();
    }
  });

  test('user menu lists About, Support, Change Password and Logout', { tag: [Tag.REGRESSION] }, async ({ dashboardPage }) => {
    await dashboardPage.topBar.openUserMenu();
    for (const item of ['About', 'Support', 'Change Password', 'Logout'] as const) {
      await expect(dashboardPage.topBar.userMenuItem(item)).toBeVisible();
    }
  });

  test('Quick Launch "Assign Leave" opens the Assign Leave form', { tag: [Tag.REGRESSION] }, async ({ dashboardPage, page }) => {
    await dashboardPage.quickLaunch('Assign Leave');
    await expect(page).toHaveURL(/\/leave\/assignLeave/);
    await expect(page.getByRole('heading', { name: 'Assign Leave' })).toBeVisible();
  });
});
