# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: recruitment.spec.ts >> Recruitment Candidates page validation
- Location: tests\recruitment.spec.ts:3:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.goto: Test timeout of 30000ms exceeded.
Call log:
  - navigating to "https://opensource-demo.orangehrmlive.com/web/index.php/recruitment/viewCandidates", waiting until "networkidle"

```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('Recruitment Candidates page validation', async ({ page }) => {
  4  | 
  5  |   await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  6  | 
  7  |   await page.fill('input[name="username"]', 'Admin');
  8  |   await page.fill('input[name="password"]', 'admin123');
  9  |   await Promise.all([
  10 |     page.waitForURL(/dashboard/),
  11 |     page.click('button[type="submit"]')
  12 |   ]);
  13 | 
> 14 |   await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/recruitment/viewCandidates', { waitUntil: 'networkidle' });
     |              ^ Error: page.goto: Test timeout of 30000ms exceeded.
  15 | 
  16 |   // Validate page
  17 |   await expect(page.getByRole('heading', { name: 'Candidates' }).first()).toBeVisible({ timeout: 30000 });
  18 | 
  19 |   // Validate search/filter section
  20 |   await expect(page.locator('input[placeholder="Search"], input[placeholder="Type for hints..."]').first()).toBeVisible({ timeout: 30000 });
  21 | 
  22 |   // Check table exists
  23 |   await expect(page.locator('.oxd-table')).toBeVisible();
  24 | });
```