import { Page, Locator } from '@playwright/test';

export class AttendancePage {

  readonly page: Page;
  readonly noteField: Locator;
  readonly punchInButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.noteField = page.locator('textarea');
    this.punchInButton = page.locator('button[type="submit"]');
  }

  async enterNote(note: string) {
    await this.noteField.fill(note);
  }

  async punchIn() {
    await this.punchInButton.click();
  }
}