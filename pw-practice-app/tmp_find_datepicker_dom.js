const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('http://localhost:4200/pages/forms/datepicker');
  await page.click("input[placeholder='Form Picker']");
  await page.waitForTimeout(2000);
  const selectors = [
    'nb-calendar-pageable-navigation',
    'nb-calendar',
    'nb-datepicker',
    '.day-cell',
    'ng-calender-view-mode',
    'ng-calendar-view-mode',
    'nb-overlay-container',
    'nb-calendar-pageable-navigation button',
  ];
  for (const selector of selectors) {
    const count = await page.locator(selector).count();
    if (count > 0) {
      console.log(`FOUND ${selector}: ${count}`);
      console.log(await page.locator(selector).first().evaluate(node => node.outerHTML));
    } else {
      console.log(`NOT FOUND ${selector}`);
    }
  }
  await browser.close();
})();
