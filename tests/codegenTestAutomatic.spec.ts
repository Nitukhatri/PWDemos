import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.demoblaze.com/');
  await page.getByRole('link', { name: 'Phones' }).click();
  await page.getByRole('heading', { name: 'Nokia lumia' }).click();

  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('link', { name: 'Add to cart' }).click();
  await page.getByRole('link', { name: 'Home (current)' }).click();
  await page.getByRole('link', { name: 'Iphone 6 32gb' }).click();
  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('link', { name: 'Add to cart' }).click();
  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('link', { name: 'Add to cart' }).click();
  await page.getByRole('link', { name: 'Home (current)' }).click();
  await page.locator('#next2').click();
  await page.getByRole('link', { name: 'MacBook Pro' }).click();
  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('link', { name: 'Add to cart' }).click();
  await page.getByRole('link', { name: 'Home (current)' }).click();
  await page.locator('#next2').click();
  await page.getByRole('link', { name: 'MacBook air' }).click();
  await page.locator('#imgp img').click();
  await page.getByRole('listitem').filter({ hasText: /^$/ }).nth(2).click();
  await page.getByRole('listitem').filter({ hasText: /^$/ }).first().click();
  await page.locator('#imgp img').click();
  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('link', { name: 'Add to cart' }).click();
  await page.getByRole('link', { name: 'Cart', exact: true }).click();
  await page.getByRole('link', { name: 'Delete' }).nth(4).click();
  await page.getByText('Total Place Order').click();
  await page.getByRole('button', { name: 'Place Order' }).click();
  await page.getByRole('textbox', { name: 'Total: 2950 Name:' }).click();
  await page.getByRole('textbox', { name: 'Total: 2950 Name:' }).fill('user');
  await page.getByRole('textbox', { name: 'Total: 2950 Name:' }).press('Tab');
  await page.getByRole('textbox', { name: 'Country:' }).fill('india');
  await page.getByRole('textbox', { name: 'Country:' }).press('Tab');
  await page.getByRole('textbox', { name: 'City:' }).fill('rohtak');
  await page.getByRole('textbox', { name: 'City:' }).press('Tab');
  await page.getByRole('textbox', { name: 'Credit card:' }).fill('12345678098765');
  await page.getByRole('textbox', { name: 'Credit card:' }).press('Tab');
  await page.getByRole('textbox', { name: 'Month:' }).fill('11');
  await page.getByRole('textbox', { name: 'Month:' }).press('Tab');
  await page.getByRole('textbox', { name: 'Year:' }).fill('2026');
  await page.getByRole('button', { name: 'Purchase' }).click();
  await expect(page.locator('body')).toContainText('Id: 6223553Amount: 2950 USDCard Number: 12345678098765Name: userDate: 27/11/2026');
  await page.getByRole('dialog', { name: 'Place order' }).click();
  await expect(page.locator('body')).toContainText('Thank you for your purchase!');
  await expect(page.locator('body')).toContainText('OK');
  await page.getByRole('button', { name: 'Purchase' }).click();
  await page.getByRole('button', { name: 'Purchase' }).click();
  await page.getByRole('button', { name: 'Purchase' }).dblclick();
  await page.getByRole('button', { name: 'Purchase' }).click({
    clickCount: 3
  });
  await page.locator('#orderModal').getByText('Close').click();
  await page.getByRole('button', { name: 'OK' }).click();
});