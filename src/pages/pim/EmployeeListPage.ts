import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from '../BasePage';
import { DataTable } from '../../components/DataTable';
import { Routes } from '../../constants/routes';

/** PIM > Employee List: search, read and delete employees. */
export class EmployeeListPage extends BasePage {
  protected readonly path = Routes.PIM_EMPLOYEE_LIST;

  readonly table: DataTable;
  readonly employeeNameInput: Locator;
  readonly employeeIdInput: Locator;
  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly addButton: Locator;

  constructor(page: Page) {
    super(page);
    this.table = new DataTable(page);
    this.employeeNameInput = this.inputByLabel('Employee Name');
    this.employeeIdInput = this.inputByLabel('Employee Id');
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.resetButton = page.getByRole('button', { name: 'Reset' });
    this.addButton = page.getByRole('button', { name: 'Add' });
  }

  async waitForReady(): Promise<void> {
    await this.topBar.expectTitle('PIM');
    await expect(this.searchButton).toBeVisible();
    await this.waitForSpinner();
  }

  async searchById(employeeId: string): Promise<void> {
    await this.employeeIdInput.fill(employeeId);
    await this.searchButton.click();
    await this.waitForSpinner();
  }

  async deleteEmployee(employeeId: string): Promise<void> {
    await this.table.deleteRow(employeeId);
    await this.toast.expectMessage('Successfully Deleted');
  }
}
