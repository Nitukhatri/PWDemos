import { test, expect } from '@playwright/test';

test('search for T-shirts and verify Faded Short Sleeve T-shirts', async ({ page }) => {
  await page.goto('http://www.automationpractice.pl/index.php');

  await page.locator('#search_query_top').fill('T-shirts');
  await page.locator('button[name="submit_search"]').click();

  await expect(
    page.getByText('Faded Short Sleeve T-shirts', { exact: true })
  ).toBeVisible();
});
