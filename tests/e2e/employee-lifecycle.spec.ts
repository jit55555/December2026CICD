import { test, expect } from '../../src/fixtures';
import { Tag } from '../../src/constants/tags';
import { buildEmployee } from '../../src/utils/dataFactory';

test.describe('E2E - employee lifecycle', { tag: [Tag.E2E, Tag.PIM] }, () => {
  test('create, find, edit and delete an employee', { tag: [Tag.REGRESSION] }, async ({
    dashboardPage, employeeListPage, addEmployeePage, personalDetailsPage,
  }) => {
    const employee = buildEmployee();
    const newFirstName = 'Edited';

    await test.step('open PIM from the dashboard', async () => {
      await dashboardPage.open();
      await dashboardPage.sidebar.navigateTo('PIM');
      await employeeListPage.waitForReady();
    });

    await test.step('add the employee', async () => {
      await employeeListPage.addButton.click();
      await addEmployeePage.waitForReady();
      await addEmployeePage.addEmployee(employee);
      await personalDetailsPage.waitForReady();
    });

    await test.step('edit the first name', async () => {
      await personalDetailsPage.updateFirstName(newFirstName);
      await expect(personalDetailsPage.firstNameInput).toHaveValue(newFirstName);
    });

    await test.step('find the employee in the list', async () => {
      await employeeListPage.open();
      await employeeListPage.searchById(employee.employeeId);
      await expect(employeeListPage.table.recordsLabel).toHaveText('(1) Record Found');
      const row = employeeListPage.table.row(employee.employeeId);
      await expect(row).toContainText(newFirstName);
      await expect(row).toContainText(employee.lastName);
    });

    await test.step('delete it and confirm it is gone', async () => {
      await employeeListPage.deleteEmployee(employee.employeeId);
      await employeeListPage.searchById(employee.employeeId);
      await employeeListPage.table.expectNoRecords();
    });
  });
});
