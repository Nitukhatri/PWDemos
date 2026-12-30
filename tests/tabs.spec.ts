import {test,expect, chromium} from '@playwright/test';

test("Handle tabs", async () => {

const browser = await chromium.launch();    // Create browser
const context = await browser.newContext();  // Create context  

// creating 2 pages
const parentPage = await context.newPage();
const page2 = await context.newPage();

await parentPage.goto("https://testautomationpractice.blogspot.com/");


// below statements only work when they write together in promise.all();
// context.waitForEvent('page');   /// return a promise it can be pending, fulfilled, rejected
// parentPage.locator("button:has-text('New Tab')").click();   //Open new tab/new page


const [childPage] = await Promise.all([context.waitForEvent('page'), parentPage.locator("button:has-text('New Tab')").click()]);

// Approach 1 : Switch between pages and get titles (using context)
const pages = context.pages();
console.log("Number of pages created : ", pages.length);

console.log("Title of the Parent page : ", await pages[0].title());
console.log("Title of the Child page : ", await pages[1].title());

//Approach 2 : alternative

console.log("Title of the Parent page : ", await parentPage.title());
console.log("Title of the Child page : ", await childPage.title());


await parentPage.waitForTimeout(5000);
await childPage.waitForTimeout(5000);




});