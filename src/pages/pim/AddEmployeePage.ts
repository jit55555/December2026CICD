import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from '../BasePage';
import { Routes } from '../../constants/routes';
import { Employee } from '../../data/types';

/** PIM > Add Employee form. */
export class AddEmployeePage extends BasePage {
  protected readonly path = Routes.PIM_ADD_EMPLOYEE;

  readonly heading: Locator;
  readonly firstNameInput: Locator;
  readonly middleNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly employeeIdInput: Locator;
  readonly saveButton: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Add Employee' });
    this.firstNameInput = page.locator('input[name="firstName"]');
    this.middleNameInput = page.locator('input[name="middleName"]');
    this.lastNameInput = page.locator('input[name="lastName"]');
    this.employeeIdInput = this.inputByLabel('Employee Id');
    this.saveButton = page.getByRole('button', { name: 'Save' });
    this.cancelButton = page.getByRole('button', { name: 'Cancel' });
  }

  async waitForReady(): Promise<void> {
    await expect(this.heading).toBeVisible();
    // the form pre-fills the next free Employee Id once it has loaded
    await expect(this.employeeIdInput).not.toHaveValue('');
  }

  async fillForm(employee: Employee): Promise<void> {
    await this.firstNameInput.fill(employee.firstName);
    if (employee.middleName) await this.middleNameInput.fill(employee.middleName);
    await this.lastNameInput.fill(employee.lastName);
    await this.employeeIdInput.fill(employee.employeeId);
  }

  async save(): Promise<void> {
    await this.saveButton.click();
  }

  /** Fill, save and wait for the Personal Details page of the new employee. */
  async addEmployee(employee: Employee): Promise<void> {
    await this.fillForm(employee);
    await this.save();
    await expect(this.page).toHaveURL(/\/pim\/viewPersonalDetails\/empNumber\/\d+/, { timeout: 30_000 });
  }
}
