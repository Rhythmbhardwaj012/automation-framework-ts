import { Page, Locator, expect } from '@playwright/test';

export class CustomerPage {

  readonly page: Page;
  readonly addButton: Locator;
  readonly customerNameInput: Locator;
  readonly descriptionInput: Locator;
  readonly saveButton: Locator;
  readonly toastMessage: Locator;

  constructor(page: Page) {

    this.page = page;

    this.addButton = page.getByRole('button', { name: 'Add' });

    this.customerNameInput =
      page.locator('input.oxd-input').last();

    this.descriptionInput =
      page.locator('textarea');

    this.saveButton =
      page.getByRole('button', { name: 'Save' });

    this.toastMessage =
      page.locator('.oxd-toast');
  }

  async addCustomer(name: string, description: string) {

    await this.addButton.click();

    await expect(
      this.page.getByRole('heading', { name: 'Add Customer' })
    ).toBeVisible();

    await this.customerNameInput.fill(name);

    await this.descriptionInput.fill(description);

    await this.saveButton.click();

    await expect(this.toastMessage).toBeVisible({
      timeout: 10000
    });
  }
}