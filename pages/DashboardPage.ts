import { Page, Locator } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;
  readonly quickLaunch;
  readonly timeAtWork;
  readonly myActions;

  constructor(page: Page) {
    this.page = page;

    this.quickLaunch = page.getByText('Quick Launch');
    this.timeAtWork = page.getByText('Time at Work');
    this.myActions = page.getByText('My Actions');
  }
}