/* 
only
skip
fail
fixme
slow
*/



import {test,expect} from '@playwright/test';

test('test 1', async ({ page }) => {

    await page.goto('https://www.google.com/');
    await expect(page).toHaveTitle('Google');
    console.log('Test 1.....');
    
});

// skip the test 
test.skip('test 2', async ({ page }) => {

    await page.goto('https://www.google.com/');
    await expect(page).toHaveTitle('Google');
    console.log('Test 2.....');

});

// skip the test on some condition
test('test 3', async ({ page,browserName }) => {
        
    test.skip(browserName === 'firefox', 'If this test browser is firefox, Condition not matching.');
    
    await page.goto('https://www.google.com/');
    await expect(page).toHaveTitle('Google');
    console.log('Test 3.....');

});

// fail
test.fail('test 4', async ({ page }) => {

    await page.goto('https://www.google.com/');
    await expect(page).toHaveTitle('Google');
    console.log('Test 4.....');
});

// fixme - basically skip the test beacuse might be it is not completed or partically completed
test.fixme('test 5', async ({ page }) => {

    await page.goto('https://www.google.com/');
    await expect(page).toHaveTitle('Google');
    console.log('Test 5.....');

});

// slow
test('test 6', async ({ page }) => {
    test.slow(); // triple the default timeout (default : 30 secs, after slow triple : 90 secs)
    await page.goto('https://www.google.com/');
    await expect(page).toHaveTitle('Google');
    console.log('Test 6.....');

});

