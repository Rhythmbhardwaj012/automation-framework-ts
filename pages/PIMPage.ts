import { Page, Locator } from '@playwright/test';

export class PIMPage {
  readonly page: Page;

  readonly pimMenu: Locator;
  readonly addBtn: Locator;

  readonly firstName: Locator;
  readonly middleName: Locator;
  readonly lastName: Locator;
  readonly saveBtn: Locator;

  // ✅ FIXED: specific locator (NO strict error)
  readonly searchInput: Locator;
  readonly searchBtn: Locator;

  readonly resultsTable: Locator;

  constructor(page: Page) {
    this.page = page;

    // Navigation
    this.pimMenu = page.locator('a[href="/web/index.php/pim/viewPimModule"]');
    this.addBtn = page.locator('button:has-text("Add")');

    // Add Employee form
    this.firstName = page.locator('input[name="firstName"]');
    this.middleName = page.locator('input[name="middleName"]');
    this.lastName = page.locator('input[name="lastName"]');
    this.saveBtn = page.getByRole('button', { name: 'Save' });

    // ✅ FIXED SEARCH LOCATORS (IMPORTANT)
    this.searchInput = page.locator('input[placeholder="Type for hints..."]').first();
    this.searchBtn = page.locator('button:has-text("Search")').first();

    // Results table
    this.resultsTable = page.locator('.oxd-table-body');
  }

  // Open PIM module
  async openPIM() {
    await this.pimMenu.click();
    await this.page.waitForURL(/pim\/viewEmployeeList/, { timeout: 30000 });
    await this.page.waitForSelector('button:has-text("Add")', { state: 'visible', timeout: 30000 });
  }

  // Add employee
  async addEmployee(first: string, middle: string, last: string) {
    await this.addBtn.click();
    await this.page.waitForSelector('input[name="firstName"]', { state: 'visible', timeout: 30000 });
    await this.firstName.fill(first);
    await this.middleName.fill(middle);
    await this.lastName.fill(last);
    await this.saveBtn.click();
  }

  // Search employee (FIXED)
  async searchEmployee(name: string) {
    await this.searchInput.waitFor({ state: 'visible', timeout: 30000 });
    await this.searchBtn.waitFor({ state: 'visible', timeout: 30000 });
    await this.searchInput.fill(name);
    await this.searchBtn.click();
  }
}