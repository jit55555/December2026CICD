import { test, expect } from '../../src/fixtures';
import { Tag } from '../../src/constants/tags';
import { buildEmployee } from '../../src/utils/dataFactory';

test.describe('PIM - Employees', { tag: [Tag.PIM] }, () => {
  test('employee list loads with its columns', { tag: [Tag.SMOKE, Tag.REGRESSION] }, async ({ employeeListPage }) => {
    await employeeListPage.open();
    expect(await employeeListPage.table.headerNames()).toEqual(
      ['Id', 'First (& Middle) Name', 'Last Name', 'Job Title', 'Employment Status', 'Sub Unit', 'Supervisor', 'Actions'],
    );
    expect(await employeeListPage.table.recordCount()).toBeGreaterThan(0);
  });

  test('Add button opens the Add Employee form', { tag: [Tag.SANITY, Tag.REGRESSION] }, async ({ employeeListPage, addEmployeePage }) => {
    await employeeListPage.open();
    await employeeListPage.addButton.click();
    await addEmployeePage.waitForReady();
    await addEmployeePage.expectUrl(/\/pim\/addEmployee/);
  });

  test('add employee saves and opens Personal Details', { tag: [Tag.SANITY, Tag.REGRESSION] }, async ({ addEmployeePage, personalDetailsPage, employeeListPage }) => {
    const employee = buildEmployee();
    await addEmployeePage.open();
    await addEmployeePage.addEmployee(employee);

    await personalDetailsPage.waitForReady();
    await expect(personalDetailsPage.firstNameInput).toHaveValue(employee.firstName);
    await expect(personalDetailsPage.lastNameInput).toHaveValue(employee.lastName);
    await expect(personalDetailsPage.employeeIdInput).toHaveValue(employee.employeeId);

    // clean up shared demo data
    await employeeListPage.open();
    await employeeListPage.searchById(employee.employeeId);
    await employeeListPage.deleteEmployee(employee.employeeId);
  });

  test('add employee without names shows Required', { tag: [Tag.REGRESSION] }, async ({ addEmployeePage }) => {
    await addEmployeePage.open();
    await addEmployeePage.save();
    await expect(addEmployeePage.fieldErrors).toHaveText(['Required', 'Required']);
  });

  test('search by unknown Employee Id finds nothing', { tag: [Tag.REGRESSION] }, async ({ employeeListPage }) => {
    await employeeListPage.open();
    await employeeListPage.searchById('ZZ99999999');
    await employeeListPage.table.expectNoRecords();
  });

  test('Reset clears the search filters', { tag: [Tag.REGRESSION] }, async ({ employeeListPage }) => {
    await employeeListPage.open();
    await employeeListPage.employeeIdInput.fill('12345');
    await employeeListPage.resetButton.click();
    await expect(employeeListPage.employeeIdInput).toHaveValue('');
  });
});
