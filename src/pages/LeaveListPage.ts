import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { DataTable } from '../components/DataTable';
import { Routes } from '../constants/routes';

/** Leave > Leave List. */
export class LeaveListPage extends BasePage {
  protected readonly path = Routes.LEAVE_LIST;

  readonly heading: Locator;
  readonly table: DataTable;
  readonly fromDateInput: Locator;
  readonly toDateInput: Locator;
  readonly searchButton: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Leave List' });
    this.table = new DataTable(page);
    this.fromDateInput = this.inputByLabel('From Date');
    this.toDateInput = this.inputByLabel('To Date');
    this.searchButton = page.getByRole('button', { name: 'Search' });
  }

  async waitForReady(): Promise<void> {
    await this.topBar.expectTitle('Leave');
    await expect(this.heading).toBeVisible();
    await this.waitForSpinner();
  }

  async openTab(name: 'Apply' | 'My Leave' | 'Entitlements' | 'Reports' | 'Configure' | 'Leave List' | 'Assign Leave'): Promise<void> {
    await this.topBar.navTabs.filter({ hasText: name }).first().click();
  }
}
