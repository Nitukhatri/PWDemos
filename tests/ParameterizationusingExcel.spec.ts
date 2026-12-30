import { test, expect } from '@playwright/test';
import * as XLSX from 'xlsx';
import path from 'path';
import fs from 'fs';

interface User {
    username: string;
    password: string;
}

// Excel file path
const filePath = path.join(process.cwd(), 'tests', 'testData.xlsx');

console.log('Excel path:', filePath);

if (!fs.existsSync(filePath)) {
    throw new Error(`Excel file not found: ${filePath}`);
}

// Read Excel file
const workbook = XLSX.readFile(filePath);

// Get first worksheet
const sheetName = workbook.SheetNames[0];
const worksheet = workbook.Sheets[sheetName];

if (!worksheet) {
    throw new Error('Worksheet not found!');
}

// Convert worksheet rows into JavaScript objects in memory
const users: User[] = XLSX.utils.sheet_to_json<User>(worksheet, {
    defval: ''
});

// Create separate test for each Excel row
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
