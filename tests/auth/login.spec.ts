import { test, expect, LOGGED_OUT } from '../../src/fixtures';
import { Tag } from '../../src/constants/tags';
import { Users, invalidLogins } from '../../src/data/users';

test.describe('Login', { tag: [Tag.AUTH] }, () => {
  test.use({ storageState: LOGGED_OUT });

  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test('login page shows the form', { tag: [Tag.SMOKE, Tag.REGRESSION] }, async ({ loginPage, page }) => {
    await expect(page).toHaveTitle('OrangeHRM');
    await expect(loginPage.heading).toBeVisible();
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
    await expect(loginPage.loginButton).toBeEnabled();
    await expect(loginPage.forgotPasswordLink).toHaveText('Forgot your password?');
  });

  test('admin can log in with valid credentials', { tag: [Tag.SMOKE, Tag.SANITY, Tag.REGRESSION] }, async ({ loginPage, dashboardPage }) => {
    await loginPage.login(Users.admin.username, Users.admin.password);
    await dashboardPage.expectUrl(/\/dashboard\/index/);
    await dashboardPage.waitForReady();
    await expect(dashboardPage.topBar.userName).toBeVisible();
  });

  for (const { title, creds, error } of invalidLogins) {
    test(`login fails with ${title}`, { tag: [Tag.SANITY, Tag.REGRESSION] }, async ({ loginPage, page }) => {
      await loginPage.login(creds.username, creds.password);
      await loginPage.expectError(error);
      await expect(page).toHaveURL(/\/auth\/login/);
    });
  }

  test('empty username and password show Required', { tag: [Tag.SANITY, Tag.REGRESSION] }, async ({ loginPage }) => {
    await loginPage.loginButton.click();
    await expect(loginPage.fieldErrors).toHaveText(['Required', 'Required']);
  });

  test('empty password shows Required under password only', { tag: [Tag.REGRESSION] }, async ({ loginPage }) => {
    await loginPage.usernameInput.fill('Admin');
    await loginPage.loginButton.click();
    await expect(loginPage.fieldErrors).toHaveCount(1);
    await expect(loginPage.fieldErrors).toHaveText('Required');
  });

  test('protected page redirects to login when logged out', { tag: [Tag.SANITY, Tag.REGRESSION] }, async ({ dashboardPage, page }) => {
    await page.goto('/web/index.php/dashboard/index');
    await expect(page).toHaveURL(/\/auth\/login/);
  });

  test('forgot password opens Reset Password and Cancel returns to login', { tag: [Tag.REGRESSION] }, async ({ loginPage, forgotPasswordPage, page }) => {
    await loginPage.goToForgotPassword();
    await forgotPasswordPage.waitForReady();
    await expect(page).toHaveURL(/requestPasswordResetCode/);
    await forgotPasswordPage.cancelButton.click();
    await loginPage.waitForReady();

    // adding extra comment to check push CI CD Pipeline
  });
});

test.describe('Logout', { tag: [Tag.AUTH] }, () => {
  // logs in on its own: logging out the shared session would break parallel tests
  test.use({ storageState: LOGGED_OUT });

  test('user can log out from the user menu', { tag: [Tag.SMOKE, Tag.REGRESSION] }, async ({ loginPage, dashboardPage, page }) => {
    await loginPage.open();
    await loginPage.login(Users.admin.username, Users.admin.password);
    await dashboardPage.waitForReady();
    await dashboardPage.topBar.logout();
    await expect(page).toHaveURL(/\/auth\/login/);
    await page.goto('/web/index.php/dashboard/index');
    await expect(page).toHaveURL(/\/auth\/login/);
  });
});
