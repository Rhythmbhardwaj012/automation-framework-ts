import { test, expect } from '@playwright/test';

test('Employee Timesheet page validation', async ({ page }) => {

  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  await page.fill('input[name="username"]', 'Admin');
  await page.fill('input[name="password"]', 'admin123');
  await Promise.all([
    page.waitForURL(/dashboard/),
    page.click('button[type="submit"]')
  ]);

  // Navigate directly
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/time/viewEmployeeTimesheet', { waitUntil: 'networkidle' });

  // Validate page load
  await expect(page.getByRole('heading', { name: 'Timesheets Pending Action' })).toBeVisible({ timeout: 30000 });

  // Validate dropdown or employee selector
  await expect(page.locator('input[placeholder="Type for hints..."]').first()).toBeVisible({ timeout: 30000 });
});