import { test, expect } from '@playwright/test';
import { LoginPage, STANDARD_PASSWORD, STANDARD_USER } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { observeSameOriginApiTraffic } from './apiTestUtils';

async function hasUsernameSessionCookie(page: import('@playwright/test').Page): Promise<boolean> {
  return page.evaluate(() =>
    document.cookie.split(';').some((cookie) => cookie.trim().startsWith('session-username=')),
  );
}

test('TC_API_009-010 - valid login establishes frontend session state without an app API call', async ({
  page,
}) => {
  const traffic = observeSameOriginApiTraffic(page);
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(STANDARD_USER, STANDARD_PASSWORD);

  await expect(page).toHaveURL(/\/inventory\.html$/);
  await new InventoryPage(page).expectLoaded();
  expect(await hasUsernameSessionCookie(page)).toBe(true);
  expect(traffic.requests).toEqual([]);
});

test('TC_API_013 - logout clears the frontend session cookie and protects inventory in the UI', async ({
  page,
}) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(STANDARD_USER, STANDARD_PASSWORD);
  await expect(page).toHaveURL(/\/inventory\.html$/);
  expect(await hasUsernameSessionCookie(page)).toBe(true);

  await page.getByRole('button', { name: 'Open Menu' }).click();
  await page.getByRole('button', { name: 'Logout' }).click();
  await expect(page).toHaveURL('https://www.saucedemo.com/');
  expect(await hasUsernameSessionCookie(page)).toBe(false);

  await page.goto('https://www.saucedemo.com/inventory.html');
  await expect(page).toHaveURL('https://www.saucedemo.com/');
  await expect(loginPage.error).toContainText('You can only access');
});
