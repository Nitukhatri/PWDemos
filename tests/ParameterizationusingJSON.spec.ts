import { test, expect } from '@playwright/test';
import users from './testData.json';

for (const user of users) {

    test(`Login test - ${user.username}`, async ({ page }) => {

        await page.goto('https://www.saucedemo.com/');

        await page.getByLabel('username').fill(user.username);
        await page.getByLabel('password').fill(user.password);

        await page.getByRole('button', { name: 'Login' }).click();


    });

}