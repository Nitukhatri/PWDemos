
import { test, expect, Locator } from '@playwright/test';

test('JQuery Datepicker', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    // Approach 1: Using fill() method

    const datePicker: Locator = page.locator('#datepicker');

    await expect(datePicker).toBeVisible();

    await datePicker.fill('11/08/2026'); // mm/dd/yyyy

    await page.waitForTimeout(5000);

    // Approach 2: Using datepicker dropdowns

    const datePicker2: Locator = page.locator('#txtDate');

    await datePicker2.click();

    const year = '2025';
    const month = 'Nov';
    const date = '08';

    await page.locator('.ui-datepicker-month').selectOption(month);

    await page.locator('.ui-datepicker-year').selectOption(year);

    await page.locator(
        `//table[contains(@class,'ui-datepicker-calendar')]//a[text()='${Number(date)}']`
    ).click();

    await page.waitForTimeout(5000);

    // Approach 3: Date range picker

    const startDate: Locator = page.locator('#start-date');
    const endDate: Locator = page.locator('#end-date');

    await startDate.fill('1990-11-08');
    await endDate.fill('2026-11-08');
    await page.locator('.submit-btn').click();

    await page.waitForTimeout(5000);
});
