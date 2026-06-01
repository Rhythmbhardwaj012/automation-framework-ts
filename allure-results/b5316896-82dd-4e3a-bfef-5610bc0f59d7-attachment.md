# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: maintenance.spec.ts >> Maintenance Module >> @smoke Access Employee Data
- Location: tests\maintenance.spec.ts:17:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: /Access Records/i })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByRole('heading', { name: /Access Records/i })
    - waiting for" https://opensource-demo.orangehrmlive.com/web/index.php/auth/adminVerify" navigation to finish...
    - navigated to "https://opensource-demo.orangehrmlive.com/web/index.php/maintenance/accessEmployeeData"

```

```yaml
- complementary:
  - navigation "Sidepanel":
    - link "client brand banner":
      - /url: https://www.orangehrm.com/
      - img "client brand banner"
    - textbox "Search"
    - button ""
    - separator
    - list:
      - listitem:
        - link "Admin":
          - /url: /web/index.php/admin/viewAdminModule
      - listitem:
        - link "PIM":
          - /url: /web/index.php/pim/viewPimModule
      - listitem:
        - link "Leave":
          - /url: /web/index.php/leave/viewLeaveModule
      - listitem:
        - link "Time":
          - /url: /web/index.php/time/viewTimeModule
      - listitem:
        - link "Recruitment":
          - /url: /web/index.php/recruitment/viewRecruitmentModule
      - listitem:
        - link "My Info":
          - /url: /web/index.php/pim/viewMyDetails
      - listitem:
        - link "Performance":
          - /url: /web/index.php/performance/viewPerformanceModule
      - listitem:
        - link "Dashboard":
          - /url: /web/index.php/dashboard/index
      - listitem:
        - link "Directory":
          - /url: /web/index.php/directory/viewDirectory
      - listitem:
        - link "Maintenance":
          - /url: /web/index.php/maintenance/viewMaintenanceModule
      - listitem:
        - link "Claim":
          - /url: /web/index.php/claim/viewClaimModule
          - img
          - text: Claim
      - listitem:
        - link "Buzz":
          - /url: /web/index.php/buzz/viewBuzz
- banner:
  - heading "Maintenance" [level=6]
  - link "Upgrade":
    - /url: https://orangehrm.com/open-source/upgrade-to-advanced
    - button "Upgrade"
  - list:
    - listitem:
      - img "profile picture"
      - paragraph: Nitin Verma
      - text: 
  - navigation "Topbar Menu":
    - list:
      - listitem: Purge Records 
      - listitem:
        - link "Access Records":
          - /url: "#"
      - button ""
- heading "Download Personal Data" [level=6]
- separator
- text: Employee Name*
- textbox "Type for hints..."
- separator
- paragraph: "* Required"
- button "Search"
- paragraph: Note
- paragraph: "Users who seek access to their data, or who seek to correct, amend, or delete the given information should direct their requests to Data@orangehrm.com with the subject \"Purge Records (Instance Identifier: T3JhbmdlSFJNX3Rlc3RAb3JhbmdlaHJtLmNvbV9PcmFuZ2VfVGVzdF9vcGVuc291cmNlLWRlbW8tbWFzdGVyLm9yYW5nZWhybWxpdmUuY29tX180LjU=)\""
- paragraph: OrangeHRM OS 5.8
- paragraph:
  - text: © 2005 - 2026
  - link "OrangeHRM, Inc":
    - /url: http://www.orangehrm.com
  - text: . All rights reserved.
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test.describe('Maintenance Module', () => {
  4  | 
  5  |   test.beforeEach(async ({ page }) => {
  6  |     // Login
  7  |     await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  8  | 
  9  |     await page.locator('input[name="username"]').fill('Admin');
  10 |     await page.locator('input[name="password"]').fill('admin123');
  11 | 
  12 |     await page.getByRole('button', { name: 'Login' }).click();
  13 | 
  14 |     await expect(page).toHaveURL(/dashboard/);
  15 |   });
  16 | 
  17 |   test('@smoke Access Employee Data', async ({ page }) => {
  18 | 
  19 |     await page.goto(
  20 |       'https://opensource-demo.orangehrmlive.com/web/index.php/maintenance/accessEmployeeData'
  21 |     );
  22 | 
  23 |     // Maintenance password verification
  24 |     await page.locator('input[type="password"]').fill('admin123');
  25 | 
  26 |     await page.getByRole('button', { name: 'Confirm' }).click();
  27 | 
  28 |     await expect(
  29 |       page.getByRole('heading', { name: /Access Records/i })
> 30 |     ).toBeVisible();
     |       ^ Error: expect(locator).toBeVisible() failed
  31 |   });
  32 | 
  33 |   test('@regression Purge Employee Records', async ({ page }) => {
  34 | 
  35 |     await page.goto(
  36 |       'https://opensource-demo.orangehrmlive.com/web/index.php/maintenance/purgeEmployee'
  37 |     );
  38 | 
  39 |     // Maintenance password verification
  40 |     await page.locator('input[type="password"]').fill('admin123');
  41 | 
  42 |     await page.getByRole('button', { name: 'Confirm' }).click();
  43 | 
  44 |     await expect(
  45 |       page.getByRole('heading', { name: /Purge Employee Records/i })
  46 |     ).toBeVisible();
  47 | 
  48 |     // Search employee
  49 |     await page
  50 |       .locator('input[placeholder="Type for hints..."]')
  51 |       .fill('Paul');
  52 | 
  53 |     await page.waitForTimeout(2000);
  54 | 
  55 |     await page.getByRole('button', { name: 'Search' }).click();
  56 | 
  57 |     await expect(page.locator('body')).toContainText('Paul');
  58 |   });
  59 | 
  60 | });
```