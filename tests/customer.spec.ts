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

    // Customer Name textbox in Add Customer popup
    this.customerNameInput = page.locator('input').nth(1);

    // Description textbox
    this.descriptionInput = page.locator('textarea');

    this.saveButton = page.getByRole('button', { name: 'Save' });

    this.toastMessage = page.locator('.oxd-toast');
  }

  async addCustomer(name: string, description: string) {
    // Click Add button
    await this.addButton.click();

    // Wait for Add Customer popup
    await expect(
      this.page.getByRole('heading', { name: 'Add Customer' })
    ).toBeVisible({ timeout: 10000 });

    // Fill customer name
    await this.customerNameInput.fill(name);

    // Fill description
    await this.descriptionInput.fill(description);

    // Save customer
    await this.saveButton.click();

    // Verify success toast
    await expect(this.toastMessage).toBeVisible({
      timeout: 10000,
    });
  }
}