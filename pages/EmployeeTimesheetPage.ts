import { Page, Locator } from '@playwright/test';

export class EmployeeTimesheetPage {
  readonly page: Page;
  readonly employeeNameInput: Locator;
  readonly viewButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.employeeNameInput = page.locator('input').first();
    this.viewButton = page.getByRole('button', { name: 'View' });
  }

  async searchEmployee(name: string) {
    await this.employeeNameInput.fill(name);
    await this.viewButton.click();
  }
}