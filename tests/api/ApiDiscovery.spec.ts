import { test, expect } from '@playwright/test';
import { LoginPage, STANDARD_PASSWORD, STANDARD_USER } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { SAUCE_DEMO_ORIGIN, observeSameOriginApiTraffic } from './apiTestUtils';

const RESPONSE_TIME_LIMIT_MS = 5000;

interface AppManifest {
  name: string;
  short_name: string;
  start_url: string;
  scope: string;
  display: string;
  icons: Array<{ src: string; sizes: string; type: string }>;
}

test('TC_API_004-007 - verify the public application document response', async ({ request }) => {
  const startedAt = Date.now();
  const response = await request.get(`${SAUCE_DEMO_ORIGIN}/`);
  const elapsedMs = Date.now() - startedAt;

  expect(response.status()).toBe(200);
  expect(response.ok()).toBeTruthy();
  expect(elapsedMs).toBeLessThan(RESPONSE_TIME_LIMIT_MS);
  expect(response.headers()['content-type']).toContain('text/html');

  const body = await response.text();
  expect(body).toContain('<title>Swag Labs</title>');
  expect(body).toContain('<div id="root"></div>');
  expect(body).toContain('/assets/index-');
});

test('TC_API_004-007 - verify the manifest response structure and content type', async ({ request }) => {
  const startedAt = Date.now();
  const response = await request.get(`${SAUCE_DEMO_ORIGIN}/manifest.json`);
  const elapsedMs = Date.now() - startedAt;

  expect(response.status()).toBe(200);
  expect(response.ok()).toBeTruthy();
  expect(elapsedMs).toBeLessThan(RESPONSE_TIME_LIMIT_MS);
  expect(response.headers()['content-type']).toContain('application/json');

  const manifest = (await response.json()) as AppManifest;
  expect(manifest).toMatchObject({
    name: 'Swag Labs',
    short_name: 'Swag Labs',
    start_url: '/.',
    scope: '/',
    display: 'browser',
  });
  expect(manifest.icons).toContainEqual({
    src: '/icon-192x192.png',
    sizes: '192x192',
    type: 'image/png',
  });
});

test('TC_API_001-003 - observe same-origin XHR and Fetch activity during valid login', async ({ page }) => {
  const traffic = observeSameOriginApiTraffic(page);
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(STANDARD_USER, STANDARD_PASSWORD);

  await expect(page).toHaveURL(/\/inventory\.html$/);
  await new InventoryPage(page).expectLoaded();
  expect(traffic.requests).toEqual([]);
  expect(traffic.responses).toEqual([]);
});
