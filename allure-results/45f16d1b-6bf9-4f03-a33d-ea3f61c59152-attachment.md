# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: leave.spec.ts >> Leave List page filters and load
- Location: tests\leave.spec.ts:3:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('input[name="username"]')

```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('Leave List page filters and load', async ({ page }) => {
  4  | 
  5  |   await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  6  | 
> 7  |   await page.fill('input[name="username"]', 'Admin');
     |              ^ Error: page.fill: Test timeout of 30000ms exceeded.
  8  |   await page.fill('input[name="password"]', 'admin123');
  9  |   await Promise.all([
  10 |     page.waitForURL(/dashboard/),
  11 |     page.click('button[type="submit"]')
  12 |   ]);
  13 | 
  14 |   await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/leave/viewLeaveList', { waitUntil: 'networkidle' });
  15 | 
  16 |   // Check page header
  17 |   await expect(page.getByRole('heading', { name: 'Leave List' }).first()).toBeVisible({ timeout: 30000 });
  18 | 
  19 |   // Check filters exist
  20 |   await expect(page.locator('input').first()).toBeVisible({ timeout: 30000 });
  21 | 
  22 |   // Example: status dropdown check
  23 |   await page.locator('div.oxd-select-text').first().click();
  24 | });
```