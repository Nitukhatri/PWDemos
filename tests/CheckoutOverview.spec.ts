import { test, expect } from '@playwright/test';
import { CheckoutPage } from '../pages/CheckoutPage';
import { moneyFromText, prepareCheckoutOverview } from './sauceDemoTestUtils';

const backpack = 'Sauce Labs Backpack';
const bikeLight = 'Sauce Labs Bike Light';

test('TC_OVERVIEW_001 - verify checkout overview details', async ({ page }) => {
  const checkoutPage = await prepareCheckoutOverview(page, [backpack]);

  const backpackRow = checkoutPage.overviewItems.filter({ hasText: backpack });
  await expect(backpackRow).toContainText('carry.allTheThings()');
  await expect(backpackRow.locator('.inventory_item_price')).toHaveText('$29.99');
  await expect(backpackRow.locator('.cart_quantity')).toHaveText('1');
  await expect(page.getByText('SauceCard #31337', { exact: true })).toBeVisible();
  await expect(page.getByText('Free Pony Express Delivery!', { exact: true })).toBeVisible();
});

test('TC_OVERVIEW_002 - verify item total equals the sum of product prices', async ({ page }) => {
  const checkoutPage = await prepareCheckoutOverview(page, [backpack, bikeLight]);
  const prices = await checkoutPage.overviewItems.locator('.inventory_item_price').allTextContents();
  const expectedItemTotal = prices.reduce((sum, price) => sum + moneyFromText(price), 0);

  expect(moneyFromText(await checkoutPage.itemTotal.innerText())).toBeCloseTo(expectedItemTotal, 2);
});

test('TC_OVERVIEW_003 - verify tax calculation', async ({ page }) => {
  const checkoutPage = await prepareCheckoutOverview(page, [backpack, bikeLight]);
  const itemTotal = moneyFromText(await checkoutPage.itemTotal.innerText());
  const expectedTax = Math.round(itemTotal * 0.08 * 100) / 100;

  expect(moneyFromText(await checkoutPage.tax.innerText())).toBeCloseTo(expectedTax, 2);
});

test('TC_OVERVIEW_004 - verify order total equals item total plus tax', async ({ page }) => {
  const checkoutPage = await prepareCheckoutOverview(page, [backpack, bikeLight]);
  const itemTotal = moneyFromText(await checkoutPage.itemTotal.innerText());
  const tax = moneyFromText(await checkoutPage.tax.innerText());
  const total = moneyFromText(await checkoutPage.total.innerText());

  expect(total).toBeCloseTo(itemTotal + tax, 2);
});

test('TC_OVERVIEW_005 - cancel the order from checkout overview', async ({ page }) => {
  const checkoutPage = await prepareCheckoutOverview(page, [backpack]);
  await page.getByRole('button', { name: 'Cancel' }).click();

  await expect(page).toHaveURL(/\/inventory\.html$/);
  await expect(page.getByText('Products', { exact: true })).toBeVisible();
});
