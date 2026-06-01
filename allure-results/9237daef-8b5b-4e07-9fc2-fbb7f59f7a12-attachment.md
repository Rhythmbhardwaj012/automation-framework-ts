# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: customer.spec.ts >> Customer Module >> @smoke Add Customer Successfully
- Location: tests\customer.spec.ts:18:7

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('.oxd-toast')
Expected substring: "Success"
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toContainText" with timeout 5000ms
  - waiting for locator('.oxd-toast')

```

```yaml
- complementary:
  - navigation "Sidepanel":
    - link "client brand banner":
      - /url: https://www.orangehrm.com/
      - img "client brand banner"
    - textbox "Search": AutomationCustomer1780338593002
    - button ""
    - separator
    - list
- banner:
  - heading "Time" [level=6]
  - link "Upgrade":
    - /url: https://orangehrm.com/open-source/upgrade-to-advanced
    - button "Upgrade"
  - list:
    - listitem:
      - img "profile picture"
      - paragraph: AutoFirst1780338513941 AutoLast1780338513941
      - text: 
  - navigation "Topbar Menu":
    - list:
      - listitem: Timesheets 
      - listitem: Attendance 
      - listitem: Reports 
      - listitem: Project Info 
      - button ""
- heading "Add Customer" [level=6]
- separator
- text: Name*
- textbox
- text: Required Description
- textbox "Type description here": Created by Playwright Automation
- separator
- paragraph: "* Required"
- button "Cancel"
- button "Save"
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
  2  | import { LoginPage } from '../pages/LoginPage';
  3  | import { CustomerPage } from '../pages/CustomerPage';
  4  | 
  5  | test.describe('Customer Module', () => {
  6  | 
  7  |   test.beforeEach(async ({ page }) => {
  8  | 
  9  |     const loginPage = new LoginPage(page);
  10 | 
  11 |     await page.goto(
  12 |       'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
  13 |     );
  14 | 
  15 |     await loginPage.login('Admin', 'admin123');
  16 |   });
  17 | 
  18 |   test('@smoke Add Customer Successfully', async ({ page }) => {
  19 | 
  20 |     const customerPage = new CustomerPage(page);
  21 | 
  22 |     await page.goto(
  23 |       'https://opensource-demo.orangehrmlive.com/web/index.php/time/viewCustomers'
  24 |     );
  25 | 
  26 |     await expect(page).toHaveURL(/viewCustomers/);
  27 | 
  28 |     const customerName =
  29 |       `AutomationCustomer${Date.now()}`;
  30 | 
  31 |     await customerPage.addCustomer(
  32 |       customerName,
  33 |       'Created by Playwright Automation'
  34 |     );
  35 | 
  36 |     // Verify success toast
  37 |     await expect(
  38 |       customerPage.toastMessage
> 39 |     ).toContainText('Success');
     |       ^ Error: expect(locator).toContainText(expected) failed
  40 | 
  41 |     // Verify newly added customer appears
  42 |     await expect(
  43 |       page.getByText(customerName)
  44 |     ).toBeVisible();
  45 |   });
  46 | 
  47 |   test('@regression Customer Page Load Verification', async ({ page }) => {
  48 | 
  49 |     const customerPage = new CustomerPage(page);
  50 | 
  51 |     await page.goto(
  52 |       'https://opensource-demo.orangehrmlive.com/web/index.php/time/viewCustomers'
  53 |     );
  54 | 
  55 |     await expect(page).toHaveURL(/viewCustomers/);
  56 | 
  57 |     await expect(
  58 |       customerPage.addButton
  59 |     ).toBeVisible();
  60 | 
  61 |     await expect(
  62 |       page.locator('.oxd-table')
  63 |     ).toBeVisible();
  64 |   });
  65 | 
  66 | });
```