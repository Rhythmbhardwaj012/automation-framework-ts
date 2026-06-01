import { Page, Locator } from '@playwright/test';

export class MyTimesheetPage {
  readonly page: Page;

  timesheetHeader: Locator;
  timesheetTable: Locator;
  tableRows: Locator;
  submitButton: Locator;
  editButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.timesheetHeader = page.getByText('My Timesheet');
    this.timesheetTable = page.locator('.oxd-table');
    this.tableRows = page.locator('.oxd-table-body .oxd-table-row');

    this.submitButton = page.getByRole('button', {
      name: /submit/i,
    });

    this.editButton = page.getByRole('button', {
      name: /edit/i,
    });
  }

  async open() {
    await this.page.goto(
      'https://opensource-demo.orangehrmlive.com/web/index.php/time/viewMyTimesheet'
    );
  }

  async getRowCount(): Promise<number> {
    return await this.tableRows.count();
  }
}