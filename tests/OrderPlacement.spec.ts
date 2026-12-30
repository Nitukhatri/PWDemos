import { test, expect, type Page, type TestInfo } from '@playwright/test';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { InventoryPage } from '../pages/InventoryPage';
import { loginAs, captureMilestone, moneyFromText } from './sauceDemoTestUtils';

const backpack = 'Sauce Labs Backpack';
const bikeLight = 'Sauce Labs Bike Light';

async function completePurchase(page: Page, testInfo: TestInfo): Promise<CheckoutPage> {
  const inventoryPage = await loginAs(page);
  await inventoryPage.addProduct(backpack);
  await inventoryPage.addProduct(bikeLight);
  await expect(inventoryPage.cartBadge).toHaveText('2');
  await captureMilestone(page, testInfo, 'order-products');

  await inventoryPage.openCart();
  const cartPage = new CartPage(page);
  await expect(cartPage.items).toHaveCount(2);
  await expect(cartPage.item(backpack)).toBeVisible();
  await expect(cartPage.item(bikeLight)).toBeVisible();
  await captureMilestone(page, testInfo, 'order-cart');

  await cartPage.checkout();
  const checkoutPage = new CheckoutPage(page);
  await checkoutPage.fillInformation('John', 'Smith', '110001');
  await checkoutPage.continue();
  await checkoutPage.expectOverview();
  await expect(checkoutPage.overviewItems).toHaveCount(2);
  const backpackRow = checkoutPage.overviewItems.filter({ hasText: backpack });
  const bikeLightRow = checkoutPage.overviewItems.filter({ hasText: bikeLight });
  await expect(backpackRow.locator('.inventory_item_price')).toHaveText('$29.99');
  await expect(bikeLightRow.locator('.inventory_item_price')).toHaveText('$9.99');
  await expect(backpackRow.locator('.cart_quantity')).toHaveText('1');
  await expect(bikeLightRow.locator('.cart_quantity')).toHaveText('1');
  await expect(page.getByText('SauceCard #31337', { exact: true })).toBeVisible();
  await expect(page.getByText('Free Pony Express Delivery!', { exact: true })).toBeVisible();
  await captureMilestone(page, testInfo, 'order-overview');

  const itemTotal = moneyFromText(await checkoutPage.itemTotal.innerText());
  const tax = moneyFromText(await checkoutPage.tax.innerText());
  expect(itemTotal).toBeCloseTo(39.98, 2);
  expect(tax).toBeCloseTo(3.2, 2);
  expect(moneyFromText(await checkoutPage.total.innerText())).toBeCloseTo(43.18, 2);
  expect(moneyFromText(await checkoutPage.total.innerText())).toBeCloseTo(itemTotal + tax, 2);

  await checkoutPage.finish();
  await expect(checkoutPage.confirmationHeading).toBeVisible();
  await expect(checkoutPage.confirmationMessage).toBeVisible();
  await captureMilestone(page, testInfo, 'order-complete');
  return checkoutPage;
}

test('TC_ORDER_001 - complete a purchase end to end', async ({ page }, testInfo) => {
  const checkoutPage = await completePurchase(page, testInfo);

  await expect(page).toHaveURL(/\/checkout-complete\.html$/);
  await expect(page.getByRole('img', { name: /Pony Express/i })).toBeVisible();
  await checkoutPage.backHome();
  await expect(page).toHaveURL(/\/inventory\.html$/);
  await expect(new InventoryPage(page).heading).toBeVisible();
});

test('TC_ORDER_002 - verify order confirmation', async ({ page }, testInfo) => {
  const checkoutPage = await completePurchase(page, testInfo);

  await expect(checkoutPage.confirmationHeading).toBeVisible();
  await expect(checkoutPage.confirmationMessage).toBeVisible();
  await expect(page.getByRole('img', { name: /Pony Express/i })).toBeVisible();
});

test('TC_ORDER_003 - return to products after completing an order', async ({ page }, testInfo) => {
  const checkoutPage = await completePurchase(page, testInfo);
  await checkoutPage.backHome();

  await expect(page).toHaveURL(/\/inventory\.html$/);
  await expect(new InventoryPage(page).heading).toBeVisible();
});
