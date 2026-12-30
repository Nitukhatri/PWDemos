import { test, expect } from '@playwright/test';
import { LoginPage, STANDARD_PASSWORD, STANDARD_USER } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { captureMilestone } from './sauceDemoTestUtils';

test('TC_LOGIN_001 - verify the login page', async ({ page }, testInfo) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.expectLoginPage();
  await captureMilestone(page, testInfo, 'login-page');
});

test('TC_LOGIN_002 - login with valid credentials', async ({ page }, testInfo) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(STANDARD_USER, STANDARD_PASSWORD);

  await expect(page).toHaveURL(/\/inventory\.html$/);
  const inventoryPage = new InventoryPage(page);
  await inventoryPage.expectLoaded();
  await captureMilestone(page, testInfo, 'products');
});

test('TC_LOGIN_003 - reject an invalid username', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('invalid_user', STANDARD_PASSWORD);

  await expect(loginPage.error).toContainText('do not match any user in this service');
});

test('TC_LOGIN_004 - reject an invalid password', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(STANDARD_USER, 'invalid_password');

  await expect(loginPage.error).toContainText('do not match any user in this service');
});

test('TC_LOGIN_005 - require a username when credentials are empty', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.loginButton.click();

  await expect(loginPage.error).toContainText('Username is required');
});

test('TC_LOGIN_006 - block a locked-out user', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('locked_out_user', STANDARD_PASSWORD);

  await expect(loginPage.error).toContainText('Sorry, this user has been locked out');
});

test('TC_LOGIN_007 - dismiss a login error', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('invalid_user', STANDARD_PASSWORD);
  await expect(loginPage.error).toBeVisible();

  await loginPage.dismissErrorButton.click();

  await expect(loginPage.error).toBeHidden();
});
