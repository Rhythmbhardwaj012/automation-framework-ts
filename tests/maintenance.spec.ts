import { test, expect } from '@playwright/test';

test.describe('Maintenance Module', () => {

  test.beforeEach(async ({ page }) => {
    // Login
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    await page.locator('input[name="username"]').fill('Admin');
    await page.locator('input[name="password"]').fill('admin123');

    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL(/dashboard/);
  });

  test('@smoke Access Employee Data', async ({ page }) => {

    await page.goto(
      'https://opensource-demo.orangehrmlive.com/web/index.php/maintenance/accessEmployeeData'
    );

    // Maintenance password verification
    await page.locator('input[type="password"]').fill('admin123');

    await page.getByRole('button', { name: 'Confirm' }).click();

    await expect(
      page.getByRole('heading', { name: /Access Records/i })
    ).toBeVisible();
  });

  test('@regression Purge Employee Records', async ({ page }) => {

    await page.goto(
      'https://opensource-demo.orangehrmlive.com/web/index.php/maintenance/purgeEmployee'
    );

    // Maintenance password verification
    await page.locator('input[type="password"]').fill('admin123');

    await page.getByRole('button', { name: 'Confirm' }).click();

    await expect(
      page.getByRole('heading', { name: /Purge Employee Records/i })
    ).toBeVisible();

    // Search employee
    await page
      .locator('input[placeholder="Type for hints..."]')
      .fill('Paul');

    await page.waitForTimeout(2000);

    await page.getByRole('button', { name: 'Search' }).click();

    await expect(page.locator('body')).toContainText('Paul');
  });

});