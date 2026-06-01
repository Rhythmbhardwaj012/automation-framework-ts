import { Page, Locator } from '@playwright/test';

export class EmployeeTimesheetPage {
  readonly page: Page;

  employeeNameInput: Locator;
  viewButton: Locator;
  timesheetTable: Locator;
  tableRows: Locator;

  constructor(page: Page) {
    this.page = page;

    this.employeeNameInput = page.locator('input').first();
    this.viewButton = page.getByRole('button', { name: 'View' });

    // Table locators
    this.timesheetTable = page.locator('.oxd-table');
    this.tableRows = page.locator('.oxd-table-body .oxd-table-row');
  }

  async searchEmployee(employeeName: string) {
    await this.employeeNameInput.fill(employeeName);
    await this.viewButton.click();
  }

  async getRowCount(): Promise<number> {
    return await this.tableRows.count();
  }
}