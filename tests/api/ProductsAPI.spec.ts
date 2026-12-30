import { test, expect } from '@playwright/test';
import { InventoryPage } from '../../pages/InventoryPage';
import { loginAs } from '../sauceDemoTestUtils';
import { observeSameOriginApiTraffic } from './apiTestUtils';

test('TC_API_014 - product listing is rendered without a same-origin data API', async ({ page }) => {
  const traffic = observeSameOriginApiTraffic(page);
  const inventoryPage = await loginAs(page);

  await expect(inventoryPage.productCards).toHaveCount(6);
  const imageSources = await page.locator('.inventory_item img').evaluateAll((images) =>
    images.map((image) => image.getAttribute('src')),
  );
  expect(imageSources).toHaveLength(6);
  expect(imageSources.every((source) => source?.startsWith('/assets/'))).toBe(true);
  await expect(page.locator('script[src*="/assets/index-"]')).toHaveCount(1);
  expect(traffic.requests).toEqual([]);
});
