import { test, expect } from '@playwright/test';
import { CartPage } from '../pages/CartPage';
import { InventoryPage } from '../pages/InventoryPage';
import { loginAs } from './sauceDemoTestUtils';

const backpack = 'Sauce Labs Backpack';
const bikeLight = 'Sauce Labs Bike Light';
const boltTShirt = 'Sauce Labs Bolt T-Shirt';

test('TC_CART_001 - add one product to the cart', async ({ page }) => {
  const inventoryPage = await loginAs(page);
  await inventoryPage.addProduct(backpack);

  await expect(inventoryPage.productCard(backpack).getByRole('button', { name: 'Remove' })).toBeVisible();
  await expect(inventoryPage.cartBadge).toHaveText('1');
});

test('TC_CART_002 - add multiple products to the cart', async ({ page }) => {
  const inventoryPage = await loginAs(page);
  await inventoryPage.addProduct(backpack);
  await inventoryPage.addProduct(bikeLight);
  await inventoryPage.addProduct(boltTShirt);

  await expect(inventoryPage.cartBadge).toHaveText('3');
});

test('TC_CART_003 - verify cart products and prices', async ({ page }) => {
  const inventoryPage = await loginAs(page);
  await inventoryPage.addProduct(backpack);
  await inventoryPage.addProduct(bikeLight);
  await inventoryPage.openCart();

  const cartPage = new CartPage(page);
  await expect(cartPage.items).toHaveCount(2);
  await expect(cartPage.item(backpack)).toContainText('$29.99');
  await expect(cartPage.item(bikeLight)).toContainText('$9.99');
});

test('TC_CART_004 - remove a product from the cart', async ({ page }) => {
  const inventoryPage = await loginAs(page);
  await inventoryPage.addProduct(backpack);
  await inventoryPage.addProduct(bikeLight);
  await inventoryPage.openCart();

  const cartPage = new CartPage(page);
  await cartPage.removeProduct(backpack);

  await expect(cartPage.items).toHaveCount(1);
  await expect(cartPage.item(backpack)).toHaveCount(0);
  await expect(cartPage.item(bikeLight)).toBeVisible();
  await expect(cartPage.cartBadge).toHaveText('1');
});

test('TC_CART_005 - continue shopping from the cart', async ({ page }) => {
  const inventoryPage = await loginAs(page);
  await inventoryPage.openCart();

  const cartPage = new CartPage(page);
  await cartPage.continueShopping();

  await expect(page).toHaveURL(/\/inventory\.html$/);
  await inventoryPage.expectLoaded();
});

test('TC_CART_006 - verify an empty cart', async ({ page }) => {
  const inventoryPage = await loginAs(page);
  await inventoryPage.openCart();

  const cartPage = new CartPage(page);
  await cartPage.expectEmpty();
});
