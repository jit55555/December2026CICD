import { test, expect } from '../../src/fixtures';
import { Tag } from '../../src/constants/tags';

const PROFILE_TABS = [
  'Personal Details', 'Contact Details', 'Emergency Contacts', 'Dependents', 'Immigration',
  'Job', 'Salary', 'Report-to', 'Qualifications', 'Memberships',
];

test.describe('My Info', { tag: [Tag.MY_INFO] }, () => {
  test.beforeEach(async ({ dashboardPage, personalDetailsPage }) => {
    await dashboardPage.open();
    await dashboardPage.sidebar.navigateTo('My Info');
    await personalDetailsPage.waitForReady();
  });

  test('My Info opens the logged-in user profile', { tag: [Tag.SMOKE, Tag.REGRESSION] }, async ({ personalDetailsPage }) => {
    await personalDetailsPage.expectUrl(/\/pim\/viewPersonalDetails\/empNumber\/\d+/);
    await expect(personalDetailsPage.profileName).not.toBeEmpty();
  });

  test('profile shows every section tab', { tag: [Tag.SANITY, Tag.REGRESSION] }, async ({ personalDetailsPage }) => {
    const tabs = (await personalDetailsPage.sectionTabs.allInnerTexts()).map((t) => t.trim());
    expect(tabs).toEqual(PROFILE_TABS);
  });

  test('Contact Details tab opens', { tag: [Tag.REGRESSION] }, async ({ personalDetailsPage, page }) => {
    await personalDetailsPage.openTab('Contact Details');
    await expect(page).toHaveURL(/\/pim\/contactDetails\/empNumber\/\d+/);
    await expect(page.getByRole('heading', { name: 'Contact Details' })).toBeVisible();
  });
});
