# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: customer.spec.ts >> Customer Module >> @smoke Add Customer Successfully
- Location: tests\customer.spec.ts:19:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByLabel('Name')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByLabel('Name')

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
  - heading "Time" [level=6]
  - link "Upgrade":
    - /url: https://orangehrm.com/open-source/upgrade-to-advanced
    - button "Upgrade"
  - list:
    - listitem:
      - img "profile picture"
      - paragraph: FirstNameTest LastNameTest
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
- text: Description
- textbox "Type description here"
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
  1  | import { Page, Locator, expect } from '@playwright/test';
  2  | 
  3  | export class CustomerPage {
  4  | 
  5  |   readonly page: Page;
  6  |   readonly addButton: Locator;
  7  |   readonly customerNameInput: Locator;
  8  |   readonly descriptionInput: Locator;
  9  |   readonly saveButton: Locator;
  10 |   readonly toastMessage: Locator;
  11 | 
  12 |   constructor(page: Page) {
  13 |     this.page = page;
  14 | 
  15 |     this.addButton = page.getByRole('button', { name: 'Add' });
  16 |     this.customerNameInput = page.getByLabel('Name');
  17 |     this.descriptionInput = page.getByLabel('Description');
  18 |     this.saveButton = page.locator('button:has-text("Save")');
  19 |     this.toastMessage = page.locator('.oxd-toast, .oxd-toast-container, .oxd-toast-message');
  20 |   }
  21 | 
  22 |   async addCustomer(name: string, description: string) {
  23 |     await this.addButton.click();
> 24 |     await expect(this.customerNameInput).toBeVisible();
     |                                          ^ Error: expect(locator).toBeVisible() failed
  25 | 
  26 |     await this.customerNameInput.fill(name);
  27 |     await this.descriptionInput.fill(description);
  28 | 
  29 |     await this.saveButton.click();
  30 |     await expect(this.toastMessage).toBeVisible();
  31 |   }
  32 | }
```