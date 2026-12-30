import{test,expect} from '@playwright/test';


test('Auto-Waiting and force action', async({page}) => {


    test.setTimeout(50000); // 50 sec
    await page.goto('https://demowebshop.tricentis.com/');

    // Assertions - Auto wait works
    await expect(page).toHaveURL('https://demowebshop.tricentis.com/');
    await expect(page.locator('text=welcome to our store')).toBeVisible({timeout:10000});


    // Actions - auto wait  works
    await page.locator('#small-searchterms').fill('Laptop',{force:true});   // search box - Force action 
    await page.locator('.button-1.search-box-button').click({force:true});  // clicking on search button force action


});