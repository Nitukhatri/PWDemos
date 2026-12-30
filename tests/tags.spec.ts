/*

1. Run all sanity tests:
npx playwright test tests/tagging.spec.ts -- grep "@sanity"

2. Run all regression tests:
npx playwright test tests/tagging.spec.ts -- grep "@regression"

3. Run tests which are belongs to both sanity & regression

npx playwright test tests/tagging.spec.ts -- grep "( ?=.* @sanity)( ?=.* @regression)"

( ?=.* @sanity)
( ?=. *@regression)

( ?=.* @sanity)( ?=.* @regression)

4. Run tests belongs to either sanity or regression.
npx playwright test tests/tagging.spec.ts -- grep "@sanity|@regression"

5. Run sanity tests which are not belongs to regression
npx playwright test tests/tagging.spec.ts -- grep "@sanity" -- grep-invert "@regression"

# Run smoke tests
npx playwright test --grep @smoke

# Run regression tests
npx playwright test --grep @regression

# Run tests having both tags (either matching tag)
npx playwright test --grep "@smoke|@regression"

*/



import { test , expect } from '@playwright/test';

// test('@sanity @regression check title of the home page', async ({ page }) => {

//     await page.goto('https://wwww.google.com/');
//     await expect(page).toHaveTitle('Google');

// });

test('check title of the home page', {tag : '@sanity'}, async ({ page }) => {

    await page.goto('https://wwww.google.com/');
    await expect(page).toHaveTitle('Google');

});

test('check navigation to the store page', {tag : '@regression'}, async ({ page }) => {

    await page.goto('https://wwww.google.com/');
    await page.locator("text='Store'").click();
    await expect(page).toHaveTitle('Google Store for Google Made Devices & Accessories');

});

test('check top recommendations', {tag : ['@sanity' ,'@regression']}, async ({ page }) => {

    await page.goto('https://wwww.google.com/');
    await page.locator("text='Store'").click();
    await expect(page.locator("text='Our Top Recommendations.'")).toHaveText('Our Top Recommendations.');

});