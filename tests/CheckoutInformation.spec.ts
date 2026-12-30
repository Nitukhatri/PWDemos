import { test, expect } from '@playwright/test';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { InventoryPage } from '../pages/InventoryPage';
import { loginAs } from './sauceDemoTestUtils';

async function openCheckoutInformation(page: import('@playwright/test').Page): Promise<CheckoutPage> {
  const inventoryPage = await loginAs(page);
  await inventoryPage.addProduct('Sauce Labs Backpack');
  await inventoryPage.openCart();
  await new CartPage(page).checkout();

  const checkoutPage = new CheckoutPage(page);
  await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
  await expect(checkoutPage.informationHeading).toBeVisible();
  return checkoutPage;
}

test('TC_CHECKOUT_001 - open checkout information', async ({ page }) => {
  await openCheckoutInformation(page);
});

test('TC_CHECKOUT_002 - verify the checkout form', async ({ page }) => {
  const checkoutPage = await openCheckoutInformation(page);

  await expect(checkoutPage.firstName).toBeVisible();
  await expect(checkoutPage.lastName).toBeVisible();
  await expect(checkoutPage.postalCode).toBeVisible();
  await expect(checkoutPage.continueButton).toBeVisible();
  await expect(checkoutPage.cancelButton).toBeVisible();
});

test('TC_CHECKOUT_003 - continue with valid checkout information', async ({ page }) => {
  const checkoutPage = await openCheckoutInformation(page);
  await checkoutPage.fillInformation('John', 'Smith', '110001');
  await checkoutPage.continue();

  await checkoutPage.expectOverview();
  await expect(page).toHaveURL(/\/checkout-step-two\.html$/);
});

test('TC_CHECKOUT_004 - require information when the checkout form is empty', async ({ page }) => {
  const checkoutPage = await openCheckoutInformation(page);
  await checkoutPage.continue();

  await expect(checkoutPage.error).toContainText('Error: First Name is required');
});

test('TC_CHECKOUT_005 - require a first name', async ({ page }) => {
  const checkoutPage = await openCheckoutInformation(page);
  await checkoutPage.fillInformation('', 'Smith', '110001');
  await checkoutPage.continue();

  await expect(checkoutPage.error).toContainText('Error: First Name is required');
});

test('TC_CHECKOUT_006 - require a last name', async ({ page }) => {
  const checkoutPage = await openCheckoutInformation(page);
  await checkoutPage.fillInformation('John', '', '110001');
  await checkoutPage.continue();

  await expect(checkoutPage.error).toContainText('Error: Last Name is required');
});

test('TC_CHECKOUT_007 - require a postal code', async ({ page }) => {
  const checkoutPage = await openCheckoutInformation(page);
  await checkoutPage.fillInformation('John', 'Smith', '');
  await checkoutPage.continue();

  await expect(checkoutPage.error).toContainText('Error: Postal Code is required');
});

test('TC_CHECKOUT_008 - cancel checkout information', async ({ page }) => {
  const checkoutPage = await openCheckoutInformation(page);
  await checkoutPage.cancel();

  await expect(page).toHaveURL(/\/cart\.html$/);
  await expect(new CartPage(page).heading).toBeVisible();
});
