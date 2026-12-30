import { test, expect, Locator } from '@playwright/test';

test('Playwright Actions Single Dropdowns Practice', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    // Single select dropdown option

    // Select by text (visible text)
    await page.locator('#country').selectOption('United Kingdom');

    await page.waitForTimeout(2000);

    // Select by index
    await page.locator('#country').selectOption({ index: 3 });

    await page.waitForTimeout(2000);

    // Select by value
    await page.locator('#country').selectOption({ value: 'uk' });

    await page.waitForTimeout(2000);

    // Select by Label
    await page.locator('#country').selectOption({ label: 'India' });

    await page.waitForTimeout(2000);


    // Check number of options in dropdown
    const countryDropdownOptions: Locator = page.locator("#country>option");
    // const countryDropdownOptions : Locator = page.locator("//select[@id='country']//option");

    await expect(countryDropdownOptions).toHaveCount(10);

    // Check an option present in the dropdown

    const counryOptionsText: String[] = (await countryDropdownOptions.allTextContents()).map(text => text.trim());
    console.log(counryOptionsText);
    expect(counryOptionsText).toContain('Japan');

    // Printing options from the dropdown

    for (const optionText of counryOptionsText) {

        console.log(optionText);

    }


});

test('Multiple Select Dropdown Practice', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    // await page.locator('#colors').selectOption(['Red', 'Blue', 'Green']);

    // await page.locator('#colors').selectOption(['Red', 'Blue', 'white']);

    await page.waitForTimeout(1000);

    // Select by Label
    await page.locator('#colors').selectOption([
        { label: 'Red' },
        { label: 'Blue' },
        { label: 'White' }
    ]);

    await page.waitForTimeout(2000);

    // Select by Index
    await page.locator('#colors').selectOption([
        { index: 4 },
        { index: 6 }
    ]);

    await page.waitForTimeout(2000);

    // Check number of options in dropdown
    const colorDropdownOptions: Locator = page.locator("#colors>option");
    // const countryDropdownOptions : Locator = page.locator("//select[@id='country']//option");

    await expect(colorDropdownOptions).toHaveCount(7);

    // Check an option present in the dropdown

    const colorOptionsText: String[] = (await colorDropdownOptions.allTextContents()).map(text => text.trim());
    console.log(colorOptionsText);
    expect(colorOptionsText).toContain('Yellow');

    // Printing options from the dropdown

    for (const optionText of colorOptionsText) {

        console.log(optionText);

    }

});


test('Verify Dropdown is sorted Practice', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    const animalsDropdownOptions: Locator = page.locator('#country>option');
    const animalOptionsText: string[] = (await animalsDropdownOptions.allTextContents()).map(text => text.trim());
    console.log(animalOptionsText);

    const originalList: string[] = animalOptionsText;
    const sortedList: string[] = animalOptionsText.toSorted();

    console.log('Original List : ', originalList);
    console.log('Sorted List : ', sortedList);


    // sort() changes the original array itself. It does not create a new array.
    // You assigned the same array to both originalList and animalOptionsText.
    // So both variables refer to the same array in memory.
    // When you call .sort(), the original array also gets sorted.

    // Use the spread operator ... to create a copy of the original array.

    const originalListSpread: String[] = [...animalOptionsText];
    const sortedListSpread: string[] = [...animalOptionsText].sort();

    console.log('Original List Spread:', originalListSpread);
    console.log('Sorted List Spread:', sortedListSpread);

    expect(originalListSpread).not.toEqual(sortedListSpread);

    const original = ['Apple', 'Mango', 'Banana'];
    const copy = [...original];
    const sortoriginal = original.sort();
    console.log(copy);
    console.log(sortoriginal);

    const numbers = [10, 20, 30, 40, 50];
    const result = numbers.slice(1, 4);
    console.log(result);

    // Duplicate dropdown

    const textArray = ['Apple', 'Banana', 'Mango', 'Apple', 'Orange', 'Banana', 'Grapes', 'Mango', 'Kiwi'];
    const myset = new Set<string>();
    const duplicates: string[] = [];

    for (const text of textArray) {
        if (myset.has(text)) {
            duplicates.push(text);
        }
        else {
            myset.add(text);
        }
    }

    console.log('Duplicate options : ', duplicates);
    console.log('unique options : ', myset);

});

test('AutoSuggest Dropdown', async ({ page }) => {

    await page.goto('https://www.flipkart.com/', {
        waitUntil: 'domcontentloaded'
    });

    console.log('Page title:', await page.title());
    console.log('Current URL:', page.url());

    await page.waitForTimeout(5000);

    const closeButton = page.getByRole('button', { name: '✕' });
    await closeButton.click();

    await page.locator("input[name='q']").first().pressSequentially("smart");

    await page.waitForTimeout(5000);
    // get all the suggested options
    const options: Locator = page.locator("ul>li");
    const searchCount = await options.count();
    console.log('Number of suggested options : ', searchCount);

    const optionsText: string[] = await options.allTextContents();
    console.log(optionsText);

    // for (const [index,text] of optionsText.entries() ) {
    //     if(text==='smartphone under 20000'){
    //       await options.nth(index).click();
    //         break;
    //     }
    // }

    for (let i = 0; i < searchCount; i++) {
        const text = await options.nth(i).innerText();
        if (text === 'smartphone under 20000') {
            options.nth(i).click();
            break;
        }
    }


    await page.waitForTimeout(5000);



});
