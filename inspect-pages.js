const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.fill('input[name="username"]', 'Admin');
  await page.fill('input[name="password"]', 'admin123');
  await Promise.all([page.waitForNavigation({ waitUntil: 'networkidle' }), page.click('button[type="submit"]')]);
  console.log('logged in url', page.url());

  const inspect = async (url, name) => {
    await page.goto(url, { waitUntil: 'networkidle' });
    console.log('---', name, 'url', page.url());
    const headings = await page.locator('h1, h2, h3, h4, h5, h6').allTextContents();
    console.log('headings', headings);
    const textMatches = await page.locator(`text=${name}`).allTextContents();
    console.log('text matches for', name, textMatches);
    const roleHeadings = await page.getByRole('heading').allTextContents();
    console.log('role headings', roleHeadings);
    console.log('first 5 inputs placeholders', await page.locator('input').allTextContents());
    console.log('first 5 inputs attrs');
    const inputs = await page.locator('input').elementHandles();
    for (let i = 0; i < Math.min(5, inputs.length); i++) {
      const outer = await inputs[i].evaluate(node => node.outerHTML);
      console.log('input', i, outer);
    }
    const texts = await page.locator('text=' + name).allTextContents();
    console.log('text locator contents', texts);
  };

  await inspect('https://opensource-demo.orangehrmlive.com/web/index.php/leave/viewLeaveList', 'Leave List');
  await inspect('https://opensource-demo.orangehrmlive.com/web/index.php/recruitment/viewCandidates', 'Candidates');
  await inspect('https://opensource-demo.orangehrmlive.com/web/index.php/time/viewEmployeeTimesheet', 'Timesheets');
  await inspect('https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewPersonalDetails/empNumber/7', 'Personal Details');

  await browser.close();
})();