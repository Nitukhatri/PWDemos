import {test,expect,Page,chromium} from '@playwright/test';

// Browser ---> Context ---> Pages

// Browser ---> Chromium, firefox, Webkit

// Context ---> We can have multiple contexts for multiple users/apps for the same browserprovide a way to operate multiple independent broswer sessions.

// page ---> New Tab, window, Popup

test("Browser context demo", async () => {

const browser = await chromium.launch();
const context = await browser.newContext();


const page1 : Page = await context.newPage();
await page1.goto('https://the-internet.herokuapp.com/');

const page2 : Page = await context.newPage();
await page2.goto("https://playwright.dev/docs/intro");
await expect(page2).toHaveTitle("Installation | Playwright");

const page3 : Page = await context.newPage();
await page3.goto("https://www.selenium.dev/");
await expect(page3).toHaveTitle("Selenium");

await page1.waitForTimeout(5000);
await page2.waitForTimeout(5000);
await page3.waitForTimeout(5000);



});