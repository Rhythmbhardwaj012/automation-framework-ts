const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.fill('input[name="username"]', 'Admin');
  await page.fill('input[name="password"]', 'admin123');
  await Promise.all([
    page.waitForURL(/dashboard/),
    page.click('button[type="submit"]')
  ]);
  console.log('after login url', page.url());
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/leave/viewLeaveList', { waitUntil: 'networkidle' });
  console.log('after leave url', page.url());
  await page.waitForTimeout(10000);
  console.log('after delay heading count', await page.locator('h6:has-text("Leave List")').count());
  console.log('after delay heading text', await page.locator('h6:has-text("Leave List")').allTextContents());
  console.log('after delay body snippet', (await page.content()).slice(0,2000));
  await browser.close();
})();