import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { PIMPage } from '../pages/PIMPage';

test('Add new employee in OrangeHRM PIM module', async ({ page }) => {

  const login = new LoginPage(page);
  const pim = new PIMPage(page);

  // Step 1: Login
  await login.open();
  await login.login('Admin', 'admin123');

  // Step 2: Open PIM
  await pim.openPIM();

  // Step 3: Go to Add Employee
  await pim.addEmployee('Rahul', 'Kumar', 'Sharma');

  // Step 4: Wait for navigation
  await page.waitForURL(/viewPersonalDetails/);

  // Step 6: Validate employee created
  await expect(page.locator('h6:has-text("Personal Details")')).toBeVisible({ timeout: 30000 });
});