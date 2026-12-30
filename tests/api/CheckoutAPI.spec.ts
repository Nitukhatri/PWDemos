import { test, expect } from '@playwright/test';
import { CartPage } from '../../pages/CartPage';
import { CheckoutPage } from '../../pages/CheckoutPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { loginAs } from '../sauceDemoTestUtils';
import { observeSameOriginApiTraffic } from './apiTestUtils';

test('TC_API_020-021 - checkout and order completion update frontend state without an app API', async ({
  page,
}) => {
  const traffic = observeSameOriginApiTraffic(page);
  const inventoryPage = await loginAs(page);
  await inventoryPage.addProduct('Sauce Labs Backpack');
  await inventoryPage.openCart();
  await new CartPage(page).checkout();

  const checkoutPage = new CheckoutPage(page);
  await checkoutPage.fillInformation('John', 'Smith', '110001');
  await checkoutPage.continue();
  await checkoutPage.expectOverview();
  await checkoutPage.finish();
  await expect(checkoutPage.confirmationHeading).toBeVisible();

  expect(traffic.requests).toEqual([]);
  expect(await page.evaluate(() => localStorage.getItem('cart-contents'))).toBeNull();
});
