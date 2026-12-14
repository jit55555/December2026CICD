import { expect, Locator, Page } from '@playwright/test';

/** Pop-up notification in the bottom-left corner ("Successfully Saved", "No Records Found"...). */
export class Toast {
  readonly root: Locator;

  constructor(page: Page) {
    this.root = page.locator('.oxd-toast');
  }

  async expectMessage(message: string | RegExp): Promise<void> {
    await expect(this.root.filter({ hasText: message }).first()).toBeVisible();
  }
}
