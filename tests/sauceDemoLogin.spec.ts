import { test, expect } from '@playwright/test';

test('logs in, adds two products, and verifies the cart', async ({ page }) => {
  
  test.slow();
  await page.goto('https://www.saucedemo.com/');

  const username = page.getByRole('textbox', { name: 'Username' });
  const password = page.getByRole('textbox', { name: 'Password' });

  await expect(username).toBeVisible();
  await username.fill('standard_user');
  await password.fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/\/inventory\.html$/);
  await expect(page.getByText('Products', { exact: true })).toBeVisible();
  await expect(page.locator('[data-test="error"]')).toBeHidden();

  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

  await expect(page.locator('.shopping_cart_badge')).toHaveText('2');
  await page.locator('[data-test="shopping-cart-link"]').click();

  await expect(page).toHaveURL(/\/cart\.html$/);
  await expect(page.locator('.cart_item')).toHaveCount(2);
  await expect(page.getByText('Sauce Labs Backpack', { exact: true })).toBeVisible();
  await expect(page.getByText('Sauce Labs Bike Light', { exact: true })).toBeVisible();
});
