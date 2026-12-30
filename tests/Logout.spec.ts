import { test, expect } from '@playwright/test';
import { InventoryPage } from '../pages/InventoryPage';
import { LoginPage } from '../pages/LoginPage';
import { loginAs } from './sauceDemoTestUtils';

async function openMenu(page: import('@playwright/test').Page): Promise<void> {
  await page.getByRole('button', { name: 'Open Menu' }).click();
}

test('TC_LOGOUT_001 - verify hamburger menu options', async ({ page }) => {
  await loginAs(page);
  await openMenu(page);

  await expect(page.getByRole('button', { name: 'All Items' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'About' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Logout' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Reset App State' })).toBeVisible();
});

test('TC_LOGOUT_002 - logout successfully', async ({ page }) => {
  await loginAs(page);
  await openMenu(page);
  await page.getByRole('button', { name: 'Logout' }).click();

  const loginPage = new LoginPage(page);
  await expect(page).toHaveURL('https://www.saucedemo.com/');
  await loginPage.expectLoginPage();
});

test('TC_LOGOUT_003 - block direct access to inventory after logout', async ({ page }) => {
  await loginAs(page);
  await openMenu(page);
  await page.getByRole('button', { name: 'Logout' }).click();
  await page.goto('https://www.saucedemo.com/inventory.html');

  const loginPage = new LoginPage(page);
  await expect(page).toHaveURL('https://www.saucedemo.com/');
  await expect(loginPage.error).toContainText('You can only access');
  await expect(new InventoryPage(page).heading).toBeHidden();
});

test('TC_LOGOUT_004 - login again after logout', async ({ page }) => {
  await loginAs(page);
  await openMenu(page);
  await page.getByRole('button', { name: 'Logout' }).click();

  const loginPage = new LoginPage(page);
  await loginPage.login('standard_user', 'secret_sauce');
  await expect(page).toHaveURL(/\/inventory\.html$/);
  await new InventoryPage(page).expectLoaded();
});
