import { test, expect } from '@playwright/test';

test('Authenticated Popup', async ({ browser }) => {


    //  https://the-internet.herokuapp.com/basic_auth
    // Approach 1 : https://username:password@the-internet.herokuapp.com/basic_auth

    // const context = await browser.newContext();
    // const page = await context.newPage();

    //   await page.goto("https://admin:admin@the-internet.herokuapp.com/basic_auth");


    // Approach 2 : pass the login with browser context

    const context = await browser.newContext(
        {
            httpCredentials:
            {
                username: 'admin',
                password: 'admin'

            }
        });

    const page = await context.newPage();

    await page.goto('https://the-internet.herokuapp.com/basic_auth');

    await page.waitForLoadState();

    await expect(page.locator('text=congratulations')).toBeVisible();

    await page.waitForTimeout(5000);


});