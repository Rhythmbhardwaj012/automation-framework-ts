const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.fill('input[name="username"]', 'Admin');
  await page.fill('input[name="password"]', 'admin123');
  await Promise.all([page.waitForNavigation({ waitUntil: 'networkidle' }), page.click('button[type="submit"]')]);
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/leave/viewLeaveList', { waitUntil: 'networkidle' });
  const inputs = await page.locator('input').all();
  console.log('input count:', inputs.length);
  for (let i = 0; i < inputs.length; ++i) {
    const el = inputs[i];
    console.log(i, await el.getAttribute('placeholder'), await el.getAttribute('name'), await el.getAttribute('type'), await el.evaluate(e => e.outerHTML));
  }
  const buttons = await page.locator('button').all();
  console.log('button count:', buttons.length);
  for (let i = 0; i < buttons.length; ++i) {
    const el = buttons[i];
    console.log(i, await el.textContent(), await el.getAttribute('type'), await el.evaluate(e => e.outerHTML));
  }
  await browser.close();
})();