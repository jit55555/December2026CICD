import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { Routes } from '../constants/routes';

export const DASHBOARD_WIDGETS = [
  'Time at Work',
  'My Actions',
  'Quick Launch',
  'Buzz Latest Posts',
  'Employees on Leave Today',
  'Employee Distribution by Sub Unit',
  'Employee Distribution by Location',
] as const;

export class DashboardPage extends BasePage {
  protected readonly path = Routes.DASHBOARD;

  readonly widgetTitles: Locator;
  readonly quickLaunchItems: Locator;

  constructor(page: Page) {
    super(page);
    this.widgetTitles = page.locator('.orangehrm-dashboard-widget-header p');
    this.quickLaunchItems = page.locator('.orangehrm-quick-launch-card');
  }

  async waitForReady(): Promise<void> {
    await this.topBar.expectTitle('Dashboard');
    await expect(this.widgetTitles.first()).toBeVisible();
  }

  widget(name: string): Locator {
    return this.widgetTitles.filter({ hasText: new RegExp(`^${name}$`) });
  }

  async quickLaunch(name: string): Promise<void> {
    await this.quickLaunchItems.filter({ hasText: name }).click();
  }
}
