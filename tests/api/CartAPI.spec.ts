import { test, expect } from '@playwright/test';
import { InventoryPage } from '../../pages/InventoryPage';
import { loginAs } from '../sauceDemoTestUtils';
import { observeSameOriginApiTraffic } from './apiTestUtils';

async function cartContentsCount(page: import('@playwright/test').Page): Promise<number> {
  return page.evaluate(() => {
    const storedContents = localStorage.getItem('cart-contents');
    return storedContents ? JSON.parse(storedContents).length : 0;
  });
}

test('TC_API_018-019 - add and remove cart items use frontend state, not an app API', async ({ page }) => {
  const traffic = observeSameOriginApiTraffic(page);
  const inventoryPage = await loginAs(page);

  await inventoryPage.addProduct('Sauce Labs Backpack');
  await expect(inventoryPage.cartBadge).toHaveText('1');
  expect(await cartContentsCount(page)).toBe(1);

  await inventoryPage.removeProduct('Sauce Labs Backpack');
  await expect(inventoryPage.cartBadge).toHaveCount(0);
  expect(await cartContentsCount(page)).toBe(0);
  expect(traffic.requests).toEqual([]);
});
