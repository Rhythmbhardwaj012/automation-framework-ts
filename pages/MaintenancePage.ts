import { Page, Locator, expect } from '@playwright/test';

export class MaintenancePage {

  readonly page: Page;
  readonly passwordInput: Locator;
  readonly confirmButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.passwordInput = page.locator('input[type="password"]');
    this.confirmButton = page.getByRole('button', { name: 'Confirm' });
  }

  async verifyMaintenanceAccess() {
    await this.passwordInput.fill('admin123');
    await this.confirmButton.click();
  }

  async openAccessEmployeeData() {
    await this.page.goto(
      'https://opensource-demo.orangehrmlive.com/web/index.php/maintenance/accessEmployeeData'
    );

    await this.verifyMaintenanceAccess();
  }

  async openPurgeEmployee() {
    await this.page.goto(
      'https://opensource-demo.orangehrmlive.com/web/index.php/maintenance/purgeEmployee'
    );

    await this.verifyMaintenanceAccess();
  }
}