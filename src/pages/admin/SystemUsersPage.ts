import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from '../BasePage';
import { DataTable } from '../../components/DataTable';
import { Routes } from '../../constants/routes';

export type UserRole = 'Admin' | 'ESS';
export type UserStatus = 'Enabled' | 'Disabled';

/** Admin > User Management > Users. */
export class SystemUsersPage extends BasePage {
  protected readonly path = Routes.ADMIN_USERS;

  readonly table: DataTable;
  readonly usernameInput: Locator;
  readonly userRoleSelect: Locator;
  readonly statusSelect: Locator;
  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly addButton: Locator;

  constructor(page: Page) {
    super(page);
    this.table = new DataTable(page);
    this.usernameInput = this.inputByLabel('Username');
    this.userRoleSelect = this.selectByLabel('User Role');
    this.statusSelect = this.selectByLabel('Status');
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.resetButton = page.getByRole('button', { name: 'Reset' });
    this.addButton = page.getByRole('button', { name: 'Add' });
  }

  async waitForReady(): Promise<void> {
    await this.topBar.expectTitle('Admin');
    await expect(this.searchButton).toBeVisible();
    await this.waitForSpinner();
  }

  async searchByUsername(username: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.searchButton.click();
    await this.waitForSpinner();
  }

  async filterByRole(role: UserRole): Promise<void> {
    await this.chooseOption(this.userRoleSelect, role);
    await this.searchButton.click();
    await this.waitForSpinner();
  }

  async filterByStatus(status: UserStatus): Promise<void> {
    await this.chooseOption(this.statusSelect, status);
    await this.searchButton.click();
    await this.waitForSpinner();
  }

  /** The "User Role" column (3rd cell) of every row on the current page. */
  async roleColumnValues(): Promise<string[]> {
    return (await this.table.rows.locator('.oxd-table-cell:nth-child(3)').allInnerTexts()).map((t) => t.trim());
  }

  async statusColumnValues(): Promise<string[]> {
    return (await this.table.rows.locator('.oxd-table-cell:nth-child(5)').allInnerTexts()).map((t) => t.trim());
  }
}
