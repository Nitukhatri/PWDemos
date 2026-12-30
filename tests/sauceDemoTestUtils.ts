import { expect, type Page, type TestInfo } from '@playwright/test';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { InventoryPage } from '../pages/InventoryPage';
import { LoginPage, STANDARD_PASSWORD, STANDARD_USER } from '../pages/LoginPage';

export async function loginAs(
  page: Page,
  username = STANDARD_USER,
  password = STANDARD_PASSWORD,
): Promise<InventoryPage> {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(username, password);

  const inventoryPage = new InventoryPage(page);
  await inventoryPage.expectLoaded();
  await expect(page).toHaveURL(/\/inventory\.html$/);
  return inventoryPage;
}

export async function prepareCheckoutOverview(
  page: Page,
  productNames: string[],
): Promise<CheckoutPage> {
  const inventoryPage = await loginAs(page);
  for (const productName of productNames) {
    await inventoryPage.addProduct(productName);
  }

  await inventoryPage.openCart();
  const cartPage = new CartPage(page);
  await cartPage.checkout();

  const checkoutPage = new CheckoutPage(page);
  await checkoutPage.fillInformation('John', 'Smith', '110001');
  await checkoutPage.continue();
  await checkoutPage.expectOverview();
  return checkoutPage;
}

export async function captureMilestone(
  page: Page,
  testInfo: TestInfo,
  name: string,
): Promise<void> {
  await testInfo.attach(`saucedemo-${name}.png`, {
    body: await page.screenshot({ fullPage: true }),
    contentType: 'image/png',
  });
}

export function moneyFromText(text: string): number {
  const amount = text.match(/\$([\d.]+)/)?.[1];
  if (!amount) throw new Error(`Could not read a price from "${text}"`);
  return Number(amount);
}
