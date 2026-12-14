import { expect, Locator, Page } from '@playwright/test';

export type MenuItem =
  | 'Admin' | 'PIM' | 'Leave' | 'Time' | 'Recruitment' | 'My Info' | 'Performance'
  | 'Dashboard' | 'Directory' | 'Maintenance' | 'Claim' | 'Buzz';

/** Left navigation panel, shown on every page after login. */
export class SidebarMenu {
  readonly root: Locator;
  readonly searchInput: Locator;
  readonly items: Locator;

  constructor(private readonly page: Page) {
    this.root = page.locator('aside.oxd-sidepanel');
    this.searchInput = this.root.getByPlaceholder('Search');
    this.items = this.root.locator('.oxd-main-menu-item');
  }

  item(name: MenuItem): Locator {
    return this.items.filter({ has: this.page.locator('span', { hasText: new RegExp(`^${name}$`) }) });
  }

  async navigateTo(name: MenuItem): Promise<void> {
    await this.item(name).click();
  }

  async search(text: string): Promise<void> {
    await this.searchInput.fill(text);
  }

  async visibleItemNames(): Promise<string[]> {
    return (await this.items.locator('span').allInnerTexts()).map((t) => t.trim());
  }

  async expectVisible(): Promise<void> {
    await expect(this.items.first()).toBeVisible();
  }
}
