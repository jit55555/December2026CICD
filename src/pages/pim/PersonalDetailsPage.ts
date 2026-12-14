import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from '../BasePage';
import { Routes } from '../../constants/routes';

/**
 * Employee profile > Personal Details. Used both for "My Info" (the logged-in user)
 * and for an employee opened from PIM.
 */
export class PersonalDetailsPage extends BasePage {
  protected readonly path = Routes.MY_INFO;

  readonly profileName: Locator;
  readonly sectionTabs: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly employeeIdInput: Locator;
  readonly saveButton: Locator;

  constructor(page: Page) {
    super(page);
    this.profileName = page.locator('.orangehrm-edit-employee-name h6');
    this.sectionTabs = page.locator('.orangehrm-tabs-item');
    this.firstNameInput = page.locator('input[name="firstName"]');
    this.lastNameInput = page.locator('input[name="lastName"]');
    this.employeeIdInput = this.inputByLabel('Employee Id');
    this.saveButton = page.locator('form').filter({ has: page.locator('input[name="firstName"]') }).getByRole('button', { name: 'Save' });
  }

  async waitForReady(): Promise<void> {
    await expect(this.profileName).toBeVisible();
    await expect(this.firstNameInput).not.toHaveValue('', { timeout: 20_000 });
  }

  async openTab(name: string): Promise<void> {
    await this.sectionTabs.filter({ hasText: name }).click();
  }

  async updateFirstName(name: string): Promise<void> {
    await this.firstNameInput.fill(name);
    await this.saveButton.click();
    await this.toast.expectMessage('Successfully Updated');
  }
}
