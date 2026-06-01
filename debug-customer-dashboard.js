const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.fill('input[name="username"]', 'Admin');
  await page.fill('input[name="password"]', 'admin123');
  await Promise.all([page.waitForURL(/dashboard/), page.click('button[type="submit"]')]);

  await page.waitForTimeout(15000);
  console.log('dashboard ready url', page.url());
  console.log('dashboard headings', await page.evaluate(() => Array.from(document.querySelectorAll('h1,h2,h3,h4,h5,h6')).map(el => el.textContent.trim())));
  console.log('dashboard body text snippet', await page.evaluate(() => document.body.innerText.slice(0, 1000)));
  console.log('dashboard charts count', await page.locator('.oxd-chart, .orangehrm-dashboard-grid .oxd-chart').count());
  console.log('dashboard boxes count', await page.locator('.orangehrm-dashboard-grid').count());
  console.log('dashboard quick launch text', await page.locator('text=Quick Launch').count());
  console.log('dashboard time at work text', await page.locator('text=Time at Work').count());
  console.log('dashboard my actions text', await page.locator('text=My Actions').count());

  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/time/viewCustomers', { waitUntil: 'networkidle' });
  console.log('customer page url', page.url());
  console.log('customer add button count', await page.getByRole('button', { name: 'Add' }).count());
  console.log('customer inputs count', await page.locator('input').count());
  console.log('customer textarea count', await page.locator('textarea').count());
  console.log('customer save button count', await page.getByRole('button', { name: 'Save' }).count());
  console.log('timestamp page content snippet', (await page.content()).slice(0,1200));
  await page.click('button:has-text("Add")');
  await page.waitForTimeout(2000);
  console.log('after add click customer add customer text count', await page.locator('text=Add Customer').count());
  console.log('after add click customer customer name label count', await page.locator('text=Customer Name').count());
  console.log('after add click customer button texts', await page.locator('button').allTextContents());
  console.log('after add click customer inputs count', await page.locator('input').count());
  console.log('after add click customer textarea count', await page.locator('textarea').count());
  console.log('customer label texts', await page.locator('label').allTextContents());
  console.log('customer label details', await page.evaluate(() => {
    return Array.from(document.querySelectorAll('label')).map(label => ({
      text: label.innerText.trim(),
      outerHTML: label.outerHTML.slice(0, 2000),
      parentOuterHTML: label.parentElement ? label.parentElement.outerHTML.slice(0, 2000) : null,
      grandParentOuterHTML: label.parentElement && label.parentElement.parentElement ? label.parentElement.parentElement.outerHTML.slice(0,2000) : null,
      nextSiblingOuterHTML: label.nextElementSibling ? label.nextElementSibling.outerHTML.slice(0,2000) : null
    }));
  }));
  console.log('customer dialog html', await page.evaluate(() => {
    const dlg = document.querySelector('div.oxd-dialog-container, div.oxd-form');
    return dlg ? dlg.innerHTML.slice(0, 2000) : 'no dialog';
  }));
  console.log('body text after add click snippet', await page.evaluate(() => document.body.innerText.slice(0, 1000)));
  console.log('body content contains Add Customer', await page.evaluate(() => document.body.innerText.includes('Add Customer')));
  console.log('body content contains Name', await page.evaluate(() => document.body.innerText.includes('Name')));
  console.log('body content contains Description', await page.evaluate(() => document.body.innerText.includes('Description')));
  const allInputs = await page.locator('input').elementHandles();
  for (let i = 0; i < Math.min(5, allInputs.length); i++) {
    console.log('input', i, await allInputs[i].evaluate(el => el.outerHTML));
    console.log('input', i, await allInputs[i].evaluate(el => ({ placeholder: el.placeholder, name: el.getAttribute('name'), id: el.id }))); 
    if (i === 1) {
      console.log('input 1 label text', await allInputs[i].evaluate(el => {
        const label = el.closest('label');
        return label ? label.innerText : 'no label';
      }));
    }
  }
  await page.fill('input', 'TESTCUSTOMER');
  console.log('filled name');
  console.log('toast count before save', await page.locator('.oxd-toast').count());
  const saveButtons = await page.locator('button').allTextContents();
  console.log('save button texts', saveButtons);
  await page.click('button:has-text("Save")');
  await page.waitForTimeout(3000);
  console.log('toast count after save', await page.locator('.oxd-toast').count());
  console.log('toast texts', await page.locator('.oxd-toast').allTextContents());
  await browser.close();
})();