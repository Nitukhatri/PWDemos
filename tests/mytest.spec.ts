import{ test, expect} from '@playwright/test';

// fixture - global variable : page , browser

test('verify the page title', async({page}) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    let url : string = await page.url();
    console.log('Page title is : ' + page.title());

    await expect(page).toHaveURL(/automationpractice/);

});
