import { test, expect } from '@playwright/test';
import path from 'path';
import fs from 'fs';

interface User {
    username: string;
    password: string;
}

const jsonFilePath = path.join(process.cwd(), 'tests', 'testData.json');

if (!fs.existsSync(jsonFilePath)) {
    throw new Error(`JSON test data file not found: ${jsonFilePath}`);
}

const users: User[] = JSON.parse(fs.readFileSync(jsonFilePath, 'utf8')) as User[];

// Create a separate test for each JSON row
for (const user of users) {

    test(`Login test - ${user.username}`, async ({ page }) => {

        await page.goto('https://www.saucedemo.com/');

        await page.getByLabel('Username').fill(user.username);

        await page.getByLabel('Password').fill(user.password);

        await page.getByRole('button', { name: 'Login' }).click();

        if (user.username === 'locked_out_user') {

            await expect(
                page.getByText('Sorry, this user has been locked out.')
            ).toBeVisible();

        } else {

            await expect(page).toHaveURL(/inventory.html/);

        }

    });

}
