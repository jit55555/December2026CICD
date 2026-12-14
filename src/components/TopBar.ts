import { expect, Locator, Page } from '@playwright/test';

/** Header bar: page title (breadcrumb), module tabs and the user dropdown. */
export class TopBar {
  readonly title: Locator;
  readonly userDropdown: Locator;
  readonly userName: Locator;
  readonly navTabs: Locator;

  constructor(private readonly page: Page) {
    this.title = page.locator('.oxd-topbar-header-breadcrumb h6').first();
    this.userDropdown = page.locator('.oxd-userdropdown-tab');
    this.userName = page.locator('.oxd-userdropdown-name');
    this.navTabs = page.locator('.oxd-topbar-body-nav-tab');
  }

  async expectTitle(text: string): Promise<void> {
    await expect(this.title).toHaveText(text);
  }

  async openUserMenu(): Promise<void> {
    await this.userDropdown.click();
  }

  userMenuItem(name: 'About' | 'Support' | 'Change Password' | 'Logout'): Locator {
    return this.page.locator('.oxd-dropdown-menu a', { hasText: name });
  }

  async logout(): Promise<void> {
    await this.openUserMenu();
    await this.userMenuItem('Logout').click();
  }
}
