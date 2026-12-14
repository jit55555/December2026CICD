import { test, expect } from '../../src/fixtures';
import { Tag } from '../../src/constants/tags';

test.describe('Leave', { tag: [Tag.LEAVE] }, () => {
  test.beforeEach(async ({ leaveListPage }) => {
    await leaveListPage.open();
  });

  test('leave list page loads with date filters', { tag: [Tag.SMOKE, Tag.REGRESSION] }, async ({ leaveListPage }) => {
    await expect(leaveListPage.fromDateInput).toBeVisible();
    await expect(leaveListPage.toDateInput).toBeVisible();
    await expect(leaveListPage.searchButton).toBeVisible();
  });

  test('Assign Leave tab opens the assign form', { tag: [Tag.SANITY, Tag.REGRESSION] }, async ({ leaveListPage, page }) => {
    await leaveListPage.openTab('Assign Leave');
    await expect(page).toHaveURL(/\/leave\/assignLeave/);
    await expect(page.getByRole('heading', { name: 'Assign Leave' })).toBeVisible();
  });

  test('Apply tab opens Apply Leave', { tag: [Tag.REGRESSION] }, async ({ leaveListPage, page }) => {
    await leaveListPage.openTab('Apply');
    await expect(page).toHaveURL(/\/leave\/applyLeave/);
    await expect(page.getByRole('heading', { name: 'Apply Leave' })).toBeVisible();
  });
});
