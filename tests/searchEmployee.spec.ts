import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { PIMPage } from '../pages/PIMPage';

test('Search employee', async ({ page }) => {

  const login = new LoginPage(page);
  const pim = new PIMPage(page);

  // Login
  await login.open();
  await login.login('Admin', 'admin123');

  // Open PIM
  await pim.openPIM();

  // Search employee
  await pim.searchEmployee('Rahul');

  // Validate results
  await expect(pim.resultsTable).toBeVisible();
});