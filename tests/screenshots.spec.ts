import {test,expect} from '@playwright/test';


test('Screenshots Demo', async ({page}) => {

await page.goto('https://www.demoblaze.com/');

const timeStamp = Date.now();
// page screenshot
await page.screenshot({path : 'screenshots/'+'homepage'+ timeStamp +'.png'});

// Full page Screenshots
await page.screenshot({path : 'screenshots/'+'fullpage'+ timeStamp +'.png', fullPage : true});

// specific locator/img screenshots
await page.getByRole('img', { name: 'First slide' }).screenshot({path : 'screenshots/'+'img'+ timeStamp +'.png'});


})


test('Screenshots from Config file', async ({ page }) => {
  await page.goto('https://www.demoblaze.com/');
  await page.getByRole('link', { name: 'Samsung galaxy s6' }).click();
  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('link', { name: 'Add to cart' }).click();
  await page.goto('https://www.demoblaze.com/prod.html?idp_=1');
  await page.goto('https://www.demoblaze.com/');
  await page.getByRole('link', { name: 'Nokia lumia' }).click();
  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('link', { name: 'Add to cart' }).click();
  await page.getByRole('link', { name: 'Home (current)' }).click();
  await page.getByRole('link', { name: 'Monitors' }).click();
  await page.getByRole('link', { name: 'ASUS Full HD' }).click();
  await page.getByRole('link', { name: 'Home (current)' }).click();
  await page.getByRole('link', { name: 'Monitors' }).click();
  await page.getByRole('link', { name: 'Apple monitor' }).click();
  
  // page.once('dialog', dialog => {
  //   console.log(`Dialog message: ${dialog.message()}`);
  //   dialog.dismiss().catch(() => {});
  // });
  // await page.getByRole('link', { name: 'Add to cart' }).click();
  // await page.getByRole('link', { name: 'Cart', exact: true }).click();
  // await page.getByRole('button', { name: 'Place Order' }).click();
  // await page.getByRole('textbox', { name: 'Total: 1580 Name:' }).click();
  // await page.getByRole('textbox', { name: 'Total: 1580 Name:' }).fill('user');
  // await page.getByRole('textbox', { name: 'Total: 1580 Name:' }).press('Tab');
  // await page.getByRole('textbox', { name: 'Country:' }).fill('india');
  // await page.getByRole('textbox', { name: 'Country:' }).press('Tab');
  // await page.getByRole('textbox', { name: 'City:' }).fill('gurgaon');
  // await page.getByRole('textbox', { name: 'City:' }).press('Tab');
  // await page.getByRole('textbox', { name: 'Credit card:' }).fill('1234567890');
  // await page.getByRole('textbox', { name: 'Credit card:' }).press('Tab');
  // await page.getByRole('textbox', { name: 'Month:' }).fill('11');
  // await page.getByRole('textbox', { name: 'Month:' }).press('Tab');
  // await page.getByRole('textbox', { name: 'Year:' }).fill('1995');
  // await page.getByRole('button', { name: 'Purchase' }).click();
  // await page.getByRole('dialog', { name: 'Place order' }).click();

});