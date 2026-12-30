import { test, expect } from '@playwright/test';
import { SAUCE_DEMO_ORIGIN } from './apiTestUtils';

test('TC_API_024 - public manifest contains no credentials or authentication tokens', async ({
  request,
}) => {
  const response = await request.get(`${SAUCE_DEMO_ORIGIN}/manifest.json`);
  expect(response.status()).toBe(200);

  const body = await response.text();
  expect(body).not.toMatch(/secret_sauce|standard_user|locked_out_user/i);
  expect(body).not.toMatch(/password|authorization|access[_-]?token/i);
});
