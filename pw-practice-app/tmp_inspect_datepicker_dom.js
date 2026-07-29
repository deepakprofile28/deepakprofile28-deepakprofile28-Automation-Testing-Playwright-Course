const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('http://localhost:4200/pages/forms/datepicker');
  await page.click("input[placeholder='Form Picker']");
  await page.waitForSelector('nb-calendar-pageable-navigation', { timeout: 10000 });
  const body = await page.innerHTML('body');
  console.log(body.slice(0, 12000));
  await browser.close();
})();
