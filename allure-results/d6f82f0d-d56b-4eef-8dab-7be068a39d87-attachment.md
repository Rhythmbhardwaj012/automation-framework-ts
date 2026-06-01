# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: dashboard.spec.ts >> Dashboard widgets should load successfully
- Location: tests\dashboard.spec.ts:3:5

# Error details

```
Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
Call log:
  - navigating to "/web/dashboard/index", waiting until "load"

```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('Dashboard widgets should load successfully', async ({ page }) => {
> 4  |   await page.goto('/web/dashboard/index');
     |              ^ Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
  5  | 
  6  |   await expect(page).toHaveURL(/dashboard/);
  7  | 
  8  |   await expect(page.locator('.orangehrm-dashboard-grid')).toBeVisible();
  9  | 
  10 |   await expect(page.getByText('Time at Work')).toBeVisible();
  11 | 
  12 |   await expect(page.getByText('My Actions')).toBeVisible();
  13 | 
  14 |   await expect(page.getByText('Quick Launch')).toBeVisible();
  15 | 
  16 |   await expect(page.locator('.oxd-chart')).toBeVisible();
  17 | });
```