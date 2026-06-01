import { Page, Locator } from '@playwright/test';

export class ProjectReportPage {
  readonly page: Page;
  readonly projectDropdown: Locator;
  readonly viewButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.projectDropdown = page.locator('.oxd-select-text').first();
    this.viewButton = page.getByRole('button', { name: 'View' });
  }
}