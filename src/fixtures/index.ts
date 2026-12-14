import { test as base, expect } from '@playwright/test';
import {
  AddEmployeePage, DashboardPage, DirectoryPage, EmployeeListPage, ForgotPasswordPage,
  LeaveListPage, LoginPage, PersonalDetailsPage, SystemUsersPage,
} from '../pages';

type Pages = {
  loginPage: LoginPage;
  forgotPasswordPage: ForgotPasswordPage;
  dashboardPage: DashboardPage;
  employeeListPage: EmployeeListPage;
  addEmployeePage: AddEmployeePage;
  personalDetailsPage: PersonalDetailsPage;
  systemUsersPage: SystemUsersPage;
  leaveListPage: LeaveListPage;
  directoryPage: DirectoryPage;
};

/**
 * Custom `test` that hands each test ready-made page objects.
 * Tests ask for what they need by name: test('x', async ({ dashboardPage }) => ...)
 * Only the fixtures a test asks for are created.
 */
export const test = base.extend<Pages>({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  forgotPasswordPage: async ({ page }, use) => use(new ForgotPasswordPage(page)),
  dashboardPage: async ({ page }, use) => use(new DashboardPage(page)),
  employeeListPage: async ({ page }, use) => use(new EmployeeListPage(page)),
  addEmployeePage: async ({ page }, use) => use(new AddEmployeePage(page)),
  personalDetailsPage: async ({ page }, use) => use(new PersonalDetailsPage(page)),
  systemUsersPage: async ({ page }, use) => use(new SystemUsersPage(page)),
  leaveListPage: async ({ page }, use) => use(new LeaveListPage(page)),
  directoryPage: async ({ page }, use) => use(new DirectoryPage(page)),
});

export { expect };

/** Use inside a describe to run its tests logged out (no saved session). */
export const LOGGED_OUT = { cookies: [], origins: [] };
