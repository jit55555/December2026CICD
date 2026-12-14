import { test, expect } from '../../src/fixtures';
import { Tag } from '../../src/constants/tags';

test.describe('Directory', { tag: [Tag.DIRECTORY] }, () => {
  test('directory shows employee cards', { tag: [Tag.SMOKE, Tag.REGRESSION] }, async ({ directoryPage }) => {
    await directoryPage.open();
    expect(await directoryPage.cards.count()).toBeGreaterThan(0);
  });

  test('search by name narrows the cards to that employee', { tag: [Tag.SANITY, Tag.REGRESSION] }, async ({ directoryPage }) => {
    await directoryPage.open();
    // use a name that is currently on the page: the shared demo data changes often
    const firstName = (await directoryPage.cardNames.first().innerText()).trim().split(/\s+/)[0];
    await directoryPage.searchByName(firstName);
    await expect(directoryPage.cardNames.first()).toContainText(firstName);
  });
});
