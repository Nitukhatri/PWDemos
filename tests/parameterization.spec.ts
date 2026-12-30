import { test, expect } from '@playwright/test';

const users = [
    { username: 'standard_user', password: 'secret_sauce' },
    { username: 'locked_out_user', password: 'secret_sauce' },
    { username: 'problem_user', password: 'secret_sauce' }
];

for (const user of users) {

    test(`Login test for ${user.username}`, async ({ page }) => {

        await page.goto('https://www.saucedemo.com/');

        await page.getByLabel('username').fill(user.username);
        await page.getByLabel('password').fill(user.password);

        await page.getByRole('button', { name: 'Login' }).click();

    });

}