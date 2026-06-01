import { test, expect } from '@playwright/test';

test('Recruitment Candidates page validation', async ({ page }) => {

  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  await page.fill('input[name="username"]', 'Admin');
  await page.fill('input[name="password"]', 'admin123');
  await Promise.all([
    page.waitForURL(/dashboard/),
    page.click('button[type="submit"]')
  ]);

  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/recruitment/viewCandidates', { waitUntil: 'networkidle' });

  // Validate page
  await expect(page.getByRole('heading', { name: 'Candidates' }).first()).toBeVisible({ timeout: 30000 });

  // Validate search/filter section
  await expect(page.locator('input[placeholder="Search"], input[placeholder="Type for hints..."]').first()).toBeVisible({ timeout: 30000 });

  // Check table exists
  await expect(page.locator('.oxd-table')).toBeVisible();
});