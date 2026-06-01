import { Page, Locator } from '@playwright/test';

export class RecruitmentPage {
  page: Page;

  // 👇 Declare locators properly
  candidatesHeader: Locator;
  searchInput: Locator;
  searchBtn: Locator;
  resetBtn: Locator;
  table: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators
    this.candidatesHeader = page.getByText('Candidates');
    this.searchInput = page.locator('input[type="text"]').first();
    this.searchBtn = page.getByRole('button', { name: 'Search' });
    this.resetBtn = page.getByRole('button', { name: 'Reset' });
    this.table = page.locator('.oxd-table');
  }

  async open() {
    await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/recruitment/viewCandidates');
  }

  async verifyLoaded() {
    await this.candidatesHeader.waitFor();
  }

  async searchCandidate(name: string) {
    await this.searchInput.fill(name);
    await this.searchBtn.click();
  }

  async resetSearch() {
    await this.resetBtn.click();
  }

  async isTableVisible() {
    return await this.table.isVisible();
  }
}