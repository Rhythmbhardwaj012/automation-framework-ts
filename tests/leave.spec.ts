import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('Leave List page filters and load', async ({ page }) => {

  const loginPage = new LoginPage(page);

  await loginPage.open();

  await loginPage.login(
    'Admin',
    'admin123'
  );

  await page.goto(
    'https://opensource-demo.orangehrmlive.com/web/index.php/leave/viewLeaveList'
  );

  await expect(
    page.getByRole('heading', { name: 'Leave List' })
  ).toBeVisible();

});