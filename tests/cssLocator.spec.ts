/*
CSS - Cascading Style Sheets

html+js+css = web page

2 type of CSS

1) absolute CSS
2) relative CSS


tag with id = #id
tag with class = .class
tag with attribute = tag[attribute='value']
tag with class and attribute = tag.class[attribute='value']

*/


import { test, expect } from '@playwright/test';

test('CSS Locator Practice on Demo Web Shop', async ({ page }) => {

    await page.goto('https://demowebshop.tricentis.com/');

    // 1. ID SELECTOR (#)
    await expect(page.locator('#small-searchterms')).toBeVisible();

    await page.locator('#small-searchterms').fill('Laptop');


    // 2. CLASS SELECTOR (.)
    await expect(page.locator('.header-links')).toBeVisible();

    await expect(page.locator('.product-item')).toHaveCount(6);


    // 3. TAG SELECTOR
    await expect(page.locator('h2').first()).toBeVisible();

    await expect(page.locator('input').first()).toBeVisible();


    // 4. ATTRIBUTE SELECTOR
    await expect(
        page.locator('input[type="text"]').first()
    ).toBeVisible();

    await expect(
        page.locator('a[href="/register"]')
    ).toBeVisible();

    await expect(
        page.locator('a[href="/login"]')
    ).toBeVisible();


    // 5. COMBINING CSS SELECTORS
    await expect(
        page.locator('input#small-searchterms')
    ).toBeVisible();

    await expect(
        page.locator('div.header-links')
    ).toBeVisible();


    // 6. DESCENDANT SELECTOR (SPACE)
    await expect(
        page.locator('.header-links a')
    ).toHaveCount(4);

    await expect(
        page.locator('.product-item .product-title a').first()
    ).toBeVisible();


    // 7. DIRECT CHILD SELECTOR (>)
    await expect(
        page.locator('.top-menu > li').first()
    ).toBeVisible();


    // 8. FIRST-CHILD
    await expect(
        page.locator('.top-menu > li:first-child')
    ).toBeVisible();


    // 9. LAST-CHILD
    await expect(
        page.locator('.top-menu > li:last-child')
    ).toBeVisible();


    // 10. NTH-CHILD
    await expect(
        page.locator('.top-menu > li:nth-child(2)')
    ).toBeVisible();


    // 11. HAS SELECTOR
    await expect(
        page.locator('.product-item:has(.product-title)').first()
    ).toBeVisible();


    // 12. VISIBLE SELECTOR
    await expect(
        page.locator('.product-item:visible').first()
    ).toBeVisible();


    // 13. MULTIPLE ELEMENTS
    const productTitles = await page.locator('.product-title a').allTextContents();

    console.log('Product Titles:', productTitles);


    // 14. ATTRIBUTE VALUE
    const searchPlaceholder = await page.locator('#small-searchterms').getAttribute('placeholder');

    console.log('Search Placeholder:', searchPlaceholder);


    // 15. COUNT PRODUCTS
    const productCount = await page.locator('.product-item').count();

    console.log('Total Products:', productCount);

});

