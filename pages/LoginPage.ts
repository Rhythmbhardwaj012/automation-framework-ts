import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly username: Locator;
  readonly password: Locator;
  readonly loginBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.username = page.locator('input[name="username"]');
    this.password = page.locator('input[name="password"]');
    this.loginBtn = page.locator('button[type="submit"]');
  }

  async open() {
    await this.page.goto('https://opensource-demo.orangehrmlive.com/', { waitUntil: 'networkidle' });
    await this.username.waitFor({ state: 'visible', timeout: 30000 });
  }

  async login(user: string, pass: string) {
    await this.username.fill(user);
    await this.password.fill(pass);
    await Promise.all([
      this.page.waitForURL(/dashboard/, { timeout: 30000 }),
      this.loginBtn.click()
    ]);
  }
}