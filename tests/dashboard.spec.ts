import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('Dashboard widgets should load successfully', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await loginPage.login('Admin', 'admin123');

  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index', { waitUntil: 'networkidle' });

  await expect(page).toHaveURL(/dashboard/);

  await expect(page.locator('.orangehrm-dashboard-grid')).toBeVisible();

  await expect(page.getByText('Time at Work')).toBeVisible();

  await expect(page.getByText('My Actions')).toBeVisible();

  await expect(page.getByText('Quick Launch')).toBeVisible();

  // OrangeHRM dashboard widgets may vary by data. Ensure the main dashboard grid is visible.
  await expect(page.locator('.orangehrm-dashboard-grid')).toBeVisible();
});