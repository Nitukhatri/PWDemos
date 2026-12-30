import { test, expect, Locator } from '@playwright/test';

test('Frames Handling', async ({ page }) => {

    await page.goto('https://ui.vision/demo/webtest/frames/');

    // total number of frames present on the page.
    const frames = page.frames();
    console.log("Number of Frames : ", frames.length);

    // Aproach 1: Using page.frame() URL --- This method returns a Frame object based on the frame's name or URL.
    const frame = page.frame({ url: "https://ui.vision/demo/webtest/frames/frame_1" });
    // await frame.locator("//input[@name='mytext1']").fill('Hello');  alway wright in if condition because frame can be null


    if (frame) {
        await frame.locator("//input[@name='mytext1']").fill('Hello');
        //  await frame.fill("//input[@name='mytext1']","Hello");

    } else {
        console.log("Frame is not available");
    }


    await page.waitForTimeout(1000);

    // Aproach 2: Using page.frameLocator()

    page.frameLocator("[src='frame_1.html']").locator("[name='mytext1']").fill('Welcome');



    await page.waitForTimeout(5000);

});

test('Inner/Child Frames', async ({ page }) => {

    await page.goto('https://ui.vision/demo/webtest/frames/');

    const frame3 = page.frame({ url: 'https://ui.vision/demo/webtest/frames/frame_3' });

    // frame3?.locator("[name='mytext3']");

    if (frame3) {
        await frame3.locator("[name='mytext3']").fill('Hi hahahaha');
        const childFrames = frame3.childFrames();
        console.log("Child Frames inside the Frame 3 : ", childFrames.length);

    //    const radioButton = childFrames[0].getByLabel('I am a human');
    //    await radioButton.check();
    //    await expect(radioButton).toBeChecked();
 
        //console.log("Visible:", await radioButton.isVisible());
        //console.log("Enabled:", await radioButton.isEnabled());
        //console.log("Checked:", await radioButton.isChecked());

    }
    else {
        console.log("Frame 3 is not Found.");
    }

    await page.waitForTimeout(5000);

});