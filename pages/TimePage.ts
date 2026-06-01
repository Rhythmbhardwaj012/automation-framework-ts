import { Page, Locator } from '@playwright/test';

export class TimePage {
  page: Page;

  timesheetHeader: Locator;
  employeeInput: Locator;
  viewBtn: Locator;
  table: Locator;

  constructor(page: Page) {
    this.page = page;

    this.timesheetHeader = page.getByText('Timesheets');
    this.employeeInput = page.locator('input[placeholder="Type for hints..."]').first();
    this.viewBtn = page.getByRole('button', { name: 'View' });
    this.table = page.locator('.oxd-table');
  }

  async open() {
    await this.page.goto(
      'https://opensource-demo.orangehrmlive.com/web/index.php/time/viewEmployeeTimesheet'
    );
  }

  async verifyLoaded() {
    await this.timesheetHeader.waitFor();
  }

  async selectEmployee(name: string) {
    await this.employeeInput.fill(name);
  }

  async viewTimesheet() {
    await this.viewBtn.click();
  }

  async isTableVisible(): Promise<boolean> {
    return await this.table.isVisible();
  }
}