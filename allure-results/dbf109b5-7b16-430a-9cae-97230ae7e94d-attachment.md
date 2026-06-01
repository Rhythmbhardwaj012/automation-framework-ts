# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: customer.spec.ts >> Customer Module >> @regression Customer Page Load Verification
- Location: tests\customer.spec.ts:47:7

# Error details

```
Error: page.goto: net::ERR_ABORTED at https://opensource-demo.orangehrmlive.com/web/index.php/time/viewCustomers
Call log:
  - navigating to "https://opensource-demo.orangehrmlive.com/web/index.php/time/viewCustomers", waiting until "load"

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic:
    - complementary [ref=e4]:
      - navigation "Sidepanel" [ref=e5]:
        - generic [ref=e6]:
          - link "client brand banner" [ref=e7] [cursor=pointer]:
            - /url: https://www.orangehrm.com/
            - img "client brand banner" [ref=e9]
          - text: 
        - generic [ref=e10]:
          - generic [ref=e11]:
            - generic [ref=e12]:
              - textbox "Search" [ref=e15]
              - button "" [ref=e16] [cursor=pointer]:
                - generic [ref=e17]: 
            - separator [ref=e18]
          - list [ref=e19]:
            - listitem [ref=e20]:
              - link "Admin" [ref=e21] [cursor=pointer]:
                - /url: /web/index.php/admin/viewAdminModule
                - generic [ref=e24]: Admin
            - listitem [ref=e25]:
              - link "PIM" [ref=e26] [cursor=pointer]:
                - /url: /web/index.php/pim/viewPimModule
                - generic [ref=e40]: PIM
            - listitem [ref=e41]:
              - link "Leave" [ref=e42] [cursor=pointer]:
                - /url: /web/index.php/leave/viewLeaveModule
                - generic [ref=e45]: Leave
            - listitem [ref=e46]:
              - link "Time" [ref=e47] [cursor=pointer]:
                - /url: /web/index.php/time/viewTimeModule
                - generic [ref=e53]: Time
            - listitem [ref=e54]:
              - link "Recruitment" [ref=e55] [cursor=pointer]:
                - /url: /web/index.php/recruitment/viewRecruitmentModule
                - generic [ref=e61]: Recruitment
            - listitem [ref=e62]:
              - link "My Info" [ref=e63] [cursor=pointer]:
                - /url: /web/index.php/pim/viewMyDetails
                - generic [ref=e69]: My Info
            - listitem [ref=e70]:
              - link "Performance" [ref=e71] [cursor=pointer]:
                - /url: /web/index.php/performance/viewPerformanceModule
                - generic [ref=e79]: Performance
            - listitem [ref=e80]:
              - link "Dashboard" [ref=e81] [cursor=pointer]:
                - /url: /web/index.php/dashboard/index
                - generic [ref=e84]: Dashboard
            - listitem [ref=e85]:
              - link "Directory" [ref=e86] [cursor=pointer]:
                - /url: /web/index.php/directory/viewDirectory
                - generic [ref=e89]: Directory
            - listitem [ref=e90]:
              - link "Maintenance" [ref=e91] [cursor=pointer]:
                - /url: /web/index.php/maintenance/viewMaintenanceModule
                - generic [ref=e95]: Maintenance
            - listitem [ref=e96]:
              - link "Claim" [ref=e97] [cursor=pointer]:
                - /url: /web/index.php/claim/viewClaimModule
                - img [ref=e100]
                - generic [ref=e104]: Claim
            - listitem [ref=e105]:
              - link "Buzz" [ref=e106] [cursor=pointer]:
                - /url: /web/index.php/buzz/viewBuzz
                - generic [ref=e109]: Buzz
    - banner [ref=e110]:
      - generic [ref=e111]:
        - generic [ref=e112]:
          - text: 
          - heading "Dashboard" [level=6] [ref=e114]
        - link "Upgrade" [ref=e116]:
          - /url: https://orangehrm.com/open-source/upgrade-to-advanced
          - button "Upgrade" [ref=e117] [cursor=pointer]: Upgrade
        - list [ref=e123]:
          - listitem [ref=e124]:
            - generic [ref=e125] [cursor=pointer]:
              - img "profile picture" [ref=e126]
              - paragraph [ref=e127]: AutoFirst1780338513941 AutoLast1780338513941
              - generic [ref=e128]: 
      - navigation "Topbar Menu" [ref=e130]:
        - list [ref=e131]:
          - button "" [ref=e133] [cursor=pointer]:
            - generic [ref=e134]: 
  - generic [ref=e135]:
    - generic [ref=e137]:
      - generic [ref=e139]:
        - generic [ref=e141]:
          - generic [ref=e142]: 
          - paragraph [ref=e143]: Time at Work
        - separator [ref=e144]
      - generic [ref=e148]:
        - generic [ref=e150]:
          - generic [ref=e151]: 
          - paragraph [ref=e152]: My Actions
        - separator [ref=e153]
        - generic [ref=e155]:
          - img "No Content" [ref=e156]
          - paragraph [ref=e157]: No Pending Actions to Perform
      - generic [ref=e159]:
        - generic [ref=e161]:
          - generic [ref=e162]: 
          - paragraph [ref=e163]: Quick Launch
        - separator [ref=e164]
      - generic [ref=e168]:
        - generic [ref=e170]:
          - generic [ref=e171]: 
          - paragraph [ref=e172]: Buzz Latest Posts
        - separator [ref=e173]
      - generic [ref=e177]:
        - generic [ref=e178]:
          - paragraph [ref=e183]: Employees on Leave Today
          - generic [ref=e184] [cursor=pointer]: 
        - separator [ref=e185]
      - generic [ref=e189]:
        - generic [ref=e191]:
          - generic [ref=e192]: 
          - paragraph [ref=e193]: Employee Distribution by Sub Unit
        - separator [ref=e194]
      - generic [ref=e198]:
        - generic [ref=e200]:
          - generic [ref=e201]: 
          - paragraph [ref=e202]: Employee Distribution by Location
        - separator [ref=e203]
    - generic [ref=e206]:
      - paragraph [ref=e207]: OrangeHRM OS 5.8
      - paragraph [ref=e208]:
        - text: © 2005 - 2026
        - link "OrangeHRM, Inc" [ref=e209] [cursor=pointer]:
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
  39 |     ).toContainText('Success');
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
> 51 |     await page.goto(
     |                ^ Error: page.goto: net::ERR_ABORTED at https://opensource-demo.orangehrmlive.com/web/index.php/time/viewCustomers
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