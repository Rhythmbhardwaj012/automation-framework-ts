import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('OrangeHRM - Valid Login Test', async ({ page }) => {
  const login = new LoginPage(page);

  await login.open();
  await login.login('Admin', 'admin123');

  await expect(page).toHaveURL(/dashboard/);
});