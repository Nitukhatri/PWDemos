import { test, expect } from '@playwright/test';
import { CartPage } from '../pages/CartPage';
import { InventoryPage } from '../pages/InventoryPage';
import { LoginPage } from '../pages/LoginPage';
import { captureMilestone, loginAs } from './sauceDemoTestUtils';

test('TC_EXTRA_001 - refresh the products page', async ({ page }) => {
  const inventoryPage = await loginAs(page);
  await page.reload();

  await expect(page).toHaveURL(/\/inventory\.html$/);
  await inventoryPage.expectLoaded();
});

test('TC_EXTRA_002 - use browser back and forward between products, details, and cart', async ({ page }) => {
  const inventoryPage = await loginAs(page);
  await inventoryPage.openProductDetails('Sauce Labs Backpack');
  await expect(page.locator('.inventory_details_name')).toHaveText('Sauce Labs Backpack');

  await page.goBack();
  await inventoryPage.expectLoaded();
  await page.goForward();
  await expect(page.locator('.inventory_details_name')).toHaveText('Sauce Labs Backpack');

  await page.goBack();
  await inventoryPage.openCart();
  const cartPage = new CartPage(page);
  await expect(cartPage.heading).toBeVisible();
  await page.goBack();
  await inventoryPage.expectLoaded();
  await page.goForward();
  await expect(cartPage.heading).toBeVisible();
});

test('TC_EXTRA_003 - keep cart state while navigating between products and cart', async ({ page }) => {
  const inventoryPage = await loginAs(page);
  await inventoryPage.addProduct('Sauce Labs Backpack');
  await inventoryPage.addProduct('Sauce Labs Bike Light');
  await inventoryPage.openCart();

  const cartPage = new CartPage(page);
  await expect(cartPage.items).toHaveCount(2);
  await cartPage.continueShopping();

  await expect(inventoryPage.cartBadge).toHaveText('2');
  await expect(inventoryPage.productCard('Sauce Labs Backpack').getByRole('button', { name: 'Remove' })).toBeVisible();
  await expect(inventoryPage.productCard('Sauce Labs Bike Light').getByRole('button', { name: 'Remove' })).toBeVisible();
});

for (const username of ['problem_user', 'performance_glitch_user', 'error_user', 'visual_user']) {
  test(`TC_EXTRA_004 - verify inventory access for ${username}`, async ({ page }, testInfo) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(username, 'secret_sauce');

    await expect(page).toHaveURL(/\/inventory\.html$/);
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.expectLoaded();
    await captureMilestone(page, testInfo, `user-${username}`);
  });
}
