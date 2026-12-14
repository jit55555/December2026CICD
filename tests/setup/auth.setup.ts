import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages';
import { Users } from '../../src/data/users';
import { AUTH_FILE } from '../../src/constants/routes';

/** Runs once before the browser projects: log in through the UI and save cookies for every other test. */
setup('authenticate as Admin', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login(Users.admin.username, Users.admin.password);
  await expect(page).toHaveURL(/\/dashboard\/index/);
  await page.context().storageState({ path: AUTH_FILE });
});
