import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { Routes } from '../constants/routes';

export class ForgotPasswordPage extends BasePage {
  protected readonly path = Routes.FORGOT_PASSWORD;

  readonly heading: Locator;
  readonly usernameInput: Locator;
  readonly resetButton: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Reset Password' });
    this.usernameInput = page.locator('input[name="username"]');
    this.resetButton = page.getByRole('button', { name: 'Reset Password' });
    this.cancelButton = page.getByRole('button', { name: 'Cancel' });
  }

  async waitForReady(): Promise<void> {
    await expect(this.heading).toBeVisible();
  }

  async requestReset(username: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.resetButton.click();
  }
}
