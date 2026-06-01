import { Page, Locator } from '@playwright/test';

export class LeavePage {
  readonly page: Page;
  readonly leaveListHeader: Locator;
  readonly fromDate: Locator;
  readonly toDate: Locator;
  readonly resetButton: Locator;
  readonly searchButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.leaveListHeader = page.locator('h6:has-text("Leave List")');
    this.fromDate = page.locator('input[placeholder="dd-mm-yyyy"]').first();
    this.toDate = page.locator('input[placeholder="dd-mm-yyyy"]').nth(1);
    this.resetButton = page.getByRole('button', { name: 'Reset' });
    this.searchButton = page.getByRole('button', { name: 'Search' });
  }

  async open() {
    await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/leave/viewLeaveList', { waitUntil: 'networkidle' });
    await this.leaveListHeader.waitFor({ state: 'visible', timeout: 30000 });
  }

  async verifyPageLoaded() {
    await this.leaveListHeader.waitFor({ state: 'visible', timeout: 30000 });
  }

  async filterByDate(from: string, to: string) {
    await this.fromDate.fill(from);
    await this.toDate.fill(to);
    await this.searchButton.click();
  }

  async resetFilters() {
    await this.resetButton.click();
  }
}
