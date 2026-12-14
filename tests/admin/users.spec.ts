import { test, expect } from '../../src/fixtures';
import { Tag } from '../../src/constants/tags';
import { Users } from '../../src/data/users';

test.describe('Admin - System Users', { tag: [Tag.ADMIN] }, () => {
  test.beforeEach(async ({ systemUsersPage }) => {
    await systemUsersPage.open();
  });

  test('system users page lists users', { tag: [Tag.SMOKE, Tag.REGRESSION] }, async ({ systemUsersPage }) => {
    await expect(systemUsersPage.table.rows.first()).toBeVisible();
    expect(await systemUsersPage.table.recordCount()).toBeGreaterThan(0);
  });

  test('admin module shows its top tabs', { tag: [Tag.REGRESSION] }, async ({ systemUsersPage }) => {
    for (const tab of ['User Management', 'Job', 'Organization', 'Qualifications', 'Nationalities']) {
      await expect(systemUsersPage.topBar.navTabs.filter({ hasText: tab })).toBeVisible();
    }
  });

  test('search by username finds the Admin user', { tag: [Tag.SANITY, Tag.REGRESSION] }, async ({ systemUsersPage }) => {
    await systemUsersPage.searchByUsername(Users.admin.username);
    await expect(systemUsersPage.table.recordsLabel).toHaveText('(1) Record Found');
    await expect(systemUsersPage.table.rows.first()).toContainText(Users.admin.username);
  });

  test('filter by role ESS returns only ESS users', { tag: [Tag.REGRESSION] }, async ({ systemUsersPage }) => {
    await systemUsersPage.filterByRole('ESS');
    const roles = await systemUsersPage.roleColumnValues();
    test.skip(roles.length === 0, 'demo data currently has no ESS users');
    expect(new Set(roles)).toEqual(new Set(['ESS']));
  });

  test('filter by status Enabled returns only enabled users', { tag: [Tag.REGRESSION] }, async ({ systemUsersPage }) => {
    await systemUsersPage.filterByStatus('Enabled');
    const statuses = await systemUsersPage.statusColumnValues();
    expect(statuses.length).toBeGreaterThan(0);
    expect(new Set(statuses)).toEqual(new Set(['Enabled']));
  });

  test('search by unknown username finds nothing', { tag: [Tag.REGRESSION] }, async ({ systemUsersPage }) => {
    await systemUsersPage.searchByUsername('no_such_user_zz9');
    await systemUsersPage.table.expectNoRecords();
  });
});
