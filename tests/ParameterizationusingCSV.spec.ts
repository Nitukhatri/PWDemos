import { test } from '@playwright/test';
import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';

interface User {
    username: string;
    password: string;
}

const csvPath = path.join(__dirname, 'testData.csv');

const csvData = fs.readFileSync(csvPath, 'utf-8');

const users = parse(csvData, {
    columns: true,
    skip_empty_lines: true
}) as User[];

for (const user of users) {

    test(`Login test - ${user.username}`, async ({ page }) => {

        await page.goto('https://www.saucedemo.com/');

        await page.getByLabel('Username').fill(user.username);

        await page.getByLabel('Password').fill(user.password);

        await page.getByRole('button', { name: 'Login' }).click();

    });

}