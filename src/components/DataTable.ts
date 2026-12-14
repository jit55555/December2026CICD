import { expect, Locator, Page } from '@playwright/test';

/** OrangeHRM list grid (`.oxd-table`) with the "(N) Records Found" label above it. */
export class DataTable {
  readonly rows: Locator;
  readonly headers: Locator;
  readonly recordsLabel: Locator;

  constructor(private readonly page: Page) {
    this.rows = page.locator('.oxd-table-body .oxd-table-card');
    this.headers = page.locator('.oxd-table-header .oxd-table-header-cell');
    this.recordsLabel = page.locator('.orangehrm-horizontal-padding span').first();
  }

  row(text: string): Locator {
    return this.rows.filter({ hasText: text });
  }

  async headerNames(): Promise<string[]> {
    return (await this.headers.allInnerTexts()).map((t) => t.trim()).filter(Boolean);
  }

  /** Reads "(12) Records Found" -> 12, "No Records Found" -> 0. */
  async recordCount(): Promise<number> {
    const text = await this.recordsLabel.innerText();
    const match = text.match(/\((\d+)\)/);
    return match ? Number(match[1]) : 0;
  }

  async expectNoRecords(): Promise<void> {
    await expect(this.recordsLabel).toHaveText('No Records Found');
  }

  async deleteRow(text: string): Promise<void> {
    await this.row(text).locator('button:has(i.bi-trash)').click();
    await this.page.getByRole('button', { name: 'Yes, Delete' }).click();
  }

  async editRow(text: string): Promise<void> {
    await this.row(text).locator('button:has(i.bi-pencil-fill)').click();
  }
}
