import { Page, Locator } from '@playwright/test';

export class MyTimesheetPage {
  readonly page: Page;
  readonly timesheetTable: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.timesheetTable = page.locator('table');
    this.submitButton = page.getByRole('button', { name: 'Submit' });
  }
}