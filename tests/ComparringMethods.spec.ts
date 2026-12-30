import{test,expect,Locator} from '@playwright/test';

test('Comparing methods', async ({page}) =>{

await page.goto('https://demowebshop.tricentis.com/');

const products : Locator = page.locator('.product-title');

// innertext() vs textContent()

console.log('inner text : ', products.nth(1).innerText);
console.log('text content : ', await products.nth(1).textContent());


// Static table




});