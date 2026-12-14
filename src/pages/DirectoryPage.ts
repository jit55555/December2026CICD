import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { Routes } from '../constants/routes';

/** Directory: a card per employee, with name / job title / location filters. */
export class DirectoryPage extends BasePage {
  protected readonly path = Routes.DIRECTORY;

  readonly cards: Locator;
  readonly cardNames: Locator;
  readonly employeeNameInput: Locator;
  readonly searchButton: Locator;

  constructor(page: Page) {
    super(page);
    this.cards = page.locator('.orangehrm-directory-card');
    this.cardNames = page.locator('.orangehrm-directory-card-header');
    this.employeeNameInput = this.inputByLabel('Employee Name');
    this.searchButton = page.getByRole('button', { name: 'Search' });
  }

  async waitForReady(): Promise<void> {
    await this.topBar.expectTitle('Directory');
    await expect(this.cards.first()).toBeVisible({ timeout: 20_000 });
  }

  async searchByName(name: string): Promise<void> {
    await this.chooseAutocomplete(this.employeeNameInput, name);
    await this.searchButton.click();
    await this.waitForSpinner();
  }
}
