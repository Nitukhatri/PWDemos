import { test, expect } from '@playwright/test';
import { InventoryPage, PRODUCT_NAMES } from '../pages/InventoryPage';
import { loginAs } from './sauceDemoTestUtils';

const products = [
  {
    name: 'Sauce Labs Backpack',
    description:
      'carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.',
    price: '$29.99',
  },
  {
    name: 'Sauce Labs Bike Light',
    description:
      "A red light isn't the desired state in testing but it sure helps when riding your bike at night. Water-resistant with 3 lighting modes, 1 AAA battery included.",
    price: '$9.99',
  },
  {
    name: 'Sauce Labs Bolt T-Shirt',
    description:
      'Get your testing superhero on with the Sauce Labs bolt T-shirt. From American Apparel, 100% ringspun combed cotton, heather gray with red bolt.',
    price: '$15.99',
  },
  {
    name: 'Sauce Labs Fleece Jacket',
    description:
      "It's not every day that you come across a midweight quarter-zip fleece jacket capable of handling everything from a relaxing day outdoors to a busy day at the office.",
    price: '$49.99',
  },
  {
    name: 'Sauce Labs Onesie',
    description:
      "Rib snap infant onesie for the junior automation engineer in development. Reinforced 3-snap bottom closure, two-needle hemmed sleeved and bottom won't unravel.",
    price: '$7.99',
  },
  {
    name: 'Test.allTheThings() T-Shirt (Red)',
    description:
      'This classic Sauce Labs t-shirt is perfect to wear when cozying up to your keyboard to automate a few tests. Super-soft and comfy ringspun combed cotton.',
    price: '$15.99',
  },
];

test('TC_PRODUCT_001 - verify all product cards and product information', async ({ page }) => {
  const inventoryPage = await loginAs(page);

  await expect(inventoryPage.productCards).toHaveCount(6);
  for (const product of products) {
    const card = inventoryPage.productCard(product.name);
    await expect(card.getByRole('img', { name: product.name })).toBeVisible();
    await expect(card).toContainText(product.description);
    await expect(card.locator('.inventory_item_price')).toHaveText(product.price);
  }
});

test('TC_PRODUCT_002 - verify Backpack details and return to products', async ({ page }) => {
  const inventoryPage = await loginAs(page);
  await inventoryPage.openProductDetails('Sauce Labs Backpack');

  await expect(page).toHaveURL(/\/inventory-item\.html\?id=4$/);
  await expect(page.locator('.inventory_details_name')).toHaveText('Sauce Labs Backpack');
  await expect(page.locator('.inventory_details_desc')).toContainText('sleek, streamlined Sly Pack');
  await expect(page.locator('.inventory_details_price')).toHaveText('$29.99');
  await expect(page.getByRole('img', { name: 'Sauce Labs Backpack' })).toBeVisible();

  await page.getByRole('button', { name: 'Back to products' }).click();
  await inventoryPage.expectLoaded();
});

test('TC_PRODUCT_003 - sort products by name A to Z', async ({ page }) => {
  const inventoryPage = await loginAs(page);
  await inventoryPage.sortBy('Name (A to Z)');

  await expect.poll(() => inventoryPage.getProductNames()).toEqual([...PRODUCT_NAMES]);
});

test('TC_PRODUCT_004 - sort products by name Z to A', async ({ page }) => {
  const inventoryPage = await loginAs(page);
  await inventoryPage.sortBy('Name (Z to A)');

  await expect.poll(() => inventoryPage.getProductNames()).toEqual([...PRODUCT_NAMES].reverse());
});

test('TC_PRODUCT_005 - sort products by price low to high', async ({ page }) => {
  const inventoryPage = await loginAs(page);
  await inventoryPage.sortBy('Price (low to high)');

  const prices = await inventoryPage.getProductPrices();
  expect(prices).toEqual([...prices].sort((first, second) => first - second));
});

test('TC_PRODUCT_006 - sort products by price high to low', async ({ page }) => {
  const inventoryPage = await loginAs(page);
  await inventoryPage.sortBy('Price (high to low)');

  const prices = await inventoryPage.getProductPrices();
  expect(prices).toEqual([...prices].sort((first, second) => second - first));
});
