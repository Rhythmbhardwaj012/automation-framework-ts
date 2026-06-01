import { test, expect } from '@playwright/test';

test('Employee Personal Details page', async ({ page }) => {

  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  await page.fill('input[name="username"]', 'Admin');
  await page.fill('input[name="password"]', 'admin123');
  await Promise.all([
    page.waitForURL(/dashboard/),
    page.click('button[type="submit"]')
  ]);

  // Open PIM profile directly
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewPersonalDetails/empNumber/7', { waitUntil: 'networkidle' });

  // Validate sections
  await expect(page.locator('h6:has-text("Personal Details")')).toBeVisible();

  // Tabs validation
  await expect(page.getByText('Contact Details')).toBeVisible();
});