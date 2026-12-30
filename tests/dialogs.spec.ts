import { test, expect, Locator } from '@playwright/test';


test('Simple Dialog', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    // Enable the event/alert handling
    page.on('dialog', (dialog) => {

        console.log('Dialog type is : ',dialog.type());
        expect(dialog.type()).toContain('alert');
        console.log('Dialog type is : ',dialog.message());
       expect(dialog.message()).toContain('I am an alert box!');
        dialog.accept() 

    });

    await page.locator('#alertBtn').click();
    await page.waitForTimeout(5000);

});


test('Confirmation Dialog', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    // Enable the event/alert handling
    page.on('dialog',async (dialog) => {

        console.log('Dialog type is : ',dialog.type());
        expect(dialog.type()).toContain('confirm');
        console.log('Dialog type is : ',dialog.message());
       expect(dialog.message()).toContain('Press a button');
       // dialog.accept()   // close dialog by accepting
        dialog.dismiss();   // close dialog by dismissing

    });

    await page.locator('#confirmBtn').click();
    const dialogText = page.locator('#demo');
    const text = await dialogText.innerHTML();
    console.log('Output text : ',text);
    expect(dialogText).toHaveText(text);
    await page.waitForTimeout(5000);


});


test('Prompt Dialog', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    // Enable the event/alert handling
    page.on('dialog',async (dialog) => {

        console.log('Dialog type is : ',dialog.type());
        expect(dialog.type()).toContain('prompt');
        console.log('Dialog Text : ', dialog.message());
        expect(dialog.defaultValue()).toContain('Harry Potter'); // check default value
        dialog.accept('John');  // close dialog by accepting and input new value


    });

    await page.locator('#promptBtn').click();

    const promtText = page.locator('#demo');
    const text = await promtText.innerText();
    console.log('Output text : ',text);
    await expect(promtText).toHaveText(text);

await page.waitForTimeout(5000);

});