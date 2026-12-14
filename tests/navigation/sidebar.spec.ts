import { test, expect } from '../../src/fixtures';
import { Tag } from '../../src/constants/tags';
import { ALL_MENU_ITEMS, menuDestinations } from '../../src/data/navigation';

test.describe('Sidebar navigation', { tag: [Tag.NAVIGATION] }, () => {
  test.beforeEach(async ({ dashboardPage }) => {
    await dashboardPage.open();
  });

  test('admin sees every main menu item', { tag: [Tag.SMOKE, Tag.REGRESSION] }, async ({ dashboardPage }) => {
    expect(await dashboardPage.sidebar.visibleItemNames()).toEqual(ALL_MENU_ITEMS);
  });

  test('menu search filters the items', { tag: [Tag.SANITY, Tag.REGRESSION] }, async ({ dashboardPage }) => {
    await dashboardPage.sidebar.search('Adm');
    expect(await dashboardPage.sidebar.visibleItemNames()).toEqual(['Admin']);
    await dashboardPage.sidebar.search('xyz-no-match');
    await expect(dashboardPage.sidebar.items).toHaveCount(0);
  });

  for (const { item, title, url } of menuDestinations) {
    test(`menu "${item}" opens the ${title} module`, { tag: [Tag.REGRESSION] }, async ({ dashboardPage, page }) => {
      await dashboardPage.sidebar.navigateTo(item);
      await expect(page).toHaveURL(url);
      await dashboardPage.topBar.expectTitle(title);
    });
  }
});
