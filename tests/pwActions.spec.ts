import { test, expect, Locator } from '@playwright/test';

test('Playwright Actions Practice', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    const textBox: Locator = page.locator('#name');

    await expect(textBox).toBeVisible();
    await expect(textBox).toBeEnabled();
    await textBox.fill('Playwright');

    const maxLength = await textBox.getAttribute('maxlength');

    console.log('Max Length of Text Box is : ' + maxLength);
    expect(maxLength).toBe('15');

    await textBox.fill('John Canedy');

    const enteredValue = await textBox.inputValue();
    console.log('Entered Value in Text Box is : ' + enteredValue);
    expect(enteredValue).toBe('John Canedy');

    // radio button

    const maleRadioButton: Locator = page.locator('#male');

    await expect(maleRadioButton).toBeVisible();
    await expect(maleRadioButton).toBeEnabled();

    await expect(maleRadioButton).not.toBeChecked();
    await maleRadioButton.check();
    await expect(maleRadioButton).toBeChecked();

    console.log(await maleRadioButton.isChecked() ? 'Male Radio Button is Checked' : 'Male Radio Button is Not Checked');

    // checkbox

    const sundayCheckBox = page.getByLabel('Sunday');
    await expect(sundayCheckBox).toBeVisible();
    await sundayCheckBox.check();
    await expect(sundayCheckBox).toBeChecked();

    const tuesdayCheckBox = page.getByLabel('Tuesday');
    await expect(tuesdayCheckBox).toBeVisible();
    await tuesdayCheckBox.check();
    await expect(tuesdayCheckBox).toBeChecked();

    // checkbox all checkboxs and asset each is checked

    const days: string[] = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const checkboxes: Locator[] = days.map(index => page.getByLabel(index));
    expect(checkboxes.length).toBe(days.length);

    for (const checkbox of checkboxes) {
        await checkbox.check();
    }

    await page.waitForTimeout(3000);


// check all checkboxes simple array and loop through each checkbox and check if it is checked or not, if not then check it
    
for (const day of days) {

        const dayCheckBox = page.getByLabel(day);

        await expect(dayCheckBox).toBeVisible();
        if (!await dayCheckBox.isChecked()) 
            {

            await dayCheckBox.check();
            await expect(dayCheckBox).toBeChecked();
        }
        else {
            await dayCheckBox.uncheck();
            await expect(dayCheckBox).not.toBeChecked();
        }

    }

    await page.waitForTimeout(3000);

// randomly check checkboxes - select chckboxes by index (1,3,6) assert

const indexs : number[] = [1, 3, 6];

for (const index of indexs) {

    await checkboxes[index].check();
    await expect(checkboxes[index]).toBeChecked();
}


});