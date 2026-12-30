/*


page.getByRole() to locate by explicit and implicit accessibility attributes.
page.getByText() to locate by text content.
page.getByLabel() to locate a form control by associated label's text.
page.getByPlaceholder() to locate an input by placeholder.
page.getByAltText() to locate an element, usually image, by its text alternative.
page.getByTitle() to locate an element by its title attribute.
page.getByTestId() to locate an element based on its data-testid attribute (other attributes can be configured).

*/

import { test, expect, Locator } from '@playwright/test';

test('Verify Playwright Locators', async ({ page }) => {

    await page.goto('https://playwright.dev/');


    // Locating by page.getByAltText() to locate an element, usually image, by its text alternative.
    // use this locator when your element supports alt text such as img and area elements. 

    const logo: Locator = page.getByAltText('Playwright logo');
    await expect(logo).toBeVisible();

    // await is use when function returns a promise and we want to wait for the promise to resolve before moving to the next line of code.
    // await is use when any action is performed on the element such as click, type, hover, etc.

    // Locating by page.getBytext() to locate by text content. you can match by substring, exact text, or regex.

    //    const text : Locator = page.getByText('Playwright enables reliable web automation for testing, scripting, and AI agents.');
    //    await expect(text).toBeVisible();

    // full string   
    await expect(page.getByText('Playwright enables reliable web automation for testing, scripting, and AI agents.')).toBeVisible();

    // partial substring
    await expect(page.getByText('enables reliable web automation for testing')).toBeVisible();

    // provide regex substring case insensitive
    await expect(page.getByText(/Playwright\s+Enables\s+Reliable\s+Web\s+Automation/i)).toBeVisible();


    // Locating by page.getByRole() to locate by explicit and implicit accessibility attributes.

    await expect(page.getByRole('heading', { name: 'Playwright enables reliable web automation for testing, scripting, and AI agents.' })).toBeVisible();
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

    await page.getByRole('link', { name: 'Get started' }).click();

    await expect(page).toHaveURL('https://playwright.dev/docs/intro');
    await expect(page.getByRole('heading', { name: 'Introduction' })).toBeVisible();


});

test('Verify Locators Test Automation Practice Blog', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');
    await expect(page).toHaveURL('https://testautomationpractice.blogspot.com/');
    await expect(page.getByRole('heading', { name: 'Automation Testing Practice' })).toBeVisible();
    await page.getByRole('link', { name: 'PlaywrightPractice' }).click();

    await expect(page.getByRole('heading', { name: 'PlaywrightPractice' })).toBeVisible();

    // 1. getByRole() Locators
    await expect(page.getByRole('heading', { name: '1. getByRole() Locators' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Buttons' })).toBeVisible();
    await page.getByRole('button', { name: 'Primary Action' }).click();
    await page.getByRole('button', { name: 'Toggle Button', pressed: false }).click();
    await page.getByRole('button', { name: 'Div with button role' }).click();

    await expect(page.getByRole('heading', { name: 'Form Elements' })).toBeVisible();
    await page.getByRole('textbox', { name: 'Username:' }).fill('Nitu');
    await page.getByRole('checkbox', { name: 'Accept terms' }).check();

    await expect(page.getByRole('heading', { name: 'Navigation' })).toBeVisible();

    await expect(
        page.getByRole('menuitem', { name: 'Home' })
    ).toBeVisible();

    await expect(
        page.getByRole('menuitem', { name: 'Products' })
    ).toBeVisible();

    await expect(
        page.getByRole('menuitem', { name: 'Contact' })
    ).toBeVisible();


    // await expect(page.getByRole('alert')).toBeVisible();

    const alertMessage = page.getByRole('alert');
    await expect(alertMessage).toBeVisible();
    await expect(alertMessage).toContainText('This is an important alert message!');

    // 2. getByText() Locators

    await expect(
        page.getByRole('heading', {
            name: '2. getByText() Locators'
        })
    ).toBeVisible();

    await expect(
        page.getByText('2. getByText() Locators')
    ).toBeVisible();

    await expect(
        page.getByText('Locate elements by their text content.')
    ).toBeVisible();

    await expect(page.getByText('This paragraph contains some important text that you might want to locate. Another paragraph with colored text for demonstration.')).toBeVisible();

    await expect(
        page.getByText('This paragraph contains some important text that you might want to locate.')
    ).toBeVisible();

    await expect(
        page.getByText('Another paragraph with colored text for demonstration.')
    ).toBeVisible();

    await expect(page.getByText('important', { exact: true })).toBeVisible();

    await expect(page.getByText('colored text', { exact: true })).toBeVisible();

    // Locate first list item
    await expect(page.getByText('List item 1', { exact: true })).toBeVisible();

    // Locate second list item
    await expect(page.getByText('List item 2 with', { exact: false })).toBeVisible();

    // Locate third list item
    await expect(page.getByText('Special: Unique text identifier', { exact: true })).toBeVisible();

    // Locate nested link text
    await expect(page.getByText('link', { exact: true })).toBeEnabled();

    await page.getByText('Submit Form', { exact: true }).click();

    // 3. getByLabel() Locators

    await expect(page.getByRole('heading', { name: '3. getByLabel() Locators' })).toBeVisible();

    // 1. Explicitly associated label
    await page.getByLabel('Email Address:').fill('test@gmail.com');

    // 2. Implicitly associated label
    await page.getByLabel('Password:').fill('Test@123');

    // 3. Using aria-labelledby
    await page.getByLabel('Your Age:').fill('30');

    // 4. Radio buttons
    await page.getByLabel('Standard').check();

    await expect(page.getByLabel('Standard')).toBeChecked();

    await page.getByLabel('Express').check();

    await expect(page.getByLabel('Express')).toBeChecked();

    // 4. getByPlaceholder() Locators
    await expect(page.getByRole('heading', { name: '4. getByPlaceholder() Locators' })).toBeVisible();

    await page.getByPlaceholder('Enter your full name').fill('Test User');
    await page.getByPlaceholder('Phone number (xxx-xxx-xxxx)').fill('9876543210');
    await page.getByPlaceholder('Type your message here...').fill('This is a test message.');
    await page.getByPlaceholder('Search products...').fill('Test Product');

    await page.getByRole('button', { name: 'Search' }).click();

    // 5. getByAltText() Locators
    await expect(page.getByRole('heading', { name: '5. getByAltText() Locators' })).toBeVisible();

    await expect(page.getByAltText('logo image')).toBeVisible();

    // 6. getByTitle() Locators
    await expect(page.getByRole('heading', { name: '6. getByTitle() Locators' })).toBeVisible();

    // Home link
    const home = page.getByTitle('Home page link');
    await expect(home).toBeVisible();
    await home.hover();

    // HTML abbreviation
    const html = page.getByTitle('HyperText Markup Language');
    await expect(html).toBeVisible();
    await html.hover();

    // Span tooltip
    const tooltip = page.getByTitle('Tooltip text');
    await expect(tooltip).toBeVisible();
    await tooltip.hover();


    // 7. getByTestId() Locators
    await expect(page.getByRole('heading', { name: '7. getByTestId() Locators' })).toBeVisible();

    // Profile Name
    const profileName = page.getByTestId('profile-name');
    await expect(profileName).toHaveText('John Doe');

    // Profile Email
    const profileEmail = page.getByTestId('profile-email');
    await expect(profileEmail).toHaveText('john.doe@example.com');

    // Edit Profile Button
    const editButton = page.getByTestId('edit-profile-btn');
    await expect(editButton).toBeVisible();
    await editButton.click();

    const productNames = page.getByTestId('product-name');

    await expect(productNames).toHaveCount(3);
    await expect(productNames.nth(0)).toHaveText('Product A');
    await expect(productNames.nth(1)).toHaveText('Product B');
    await expect(productNames.nth(2)).toHaveText('Product C');
    await expect(productNames.first()).toHaveText('Product A');
    await expect(productNames.last()).toHaveText('Product C');

    const product1 = page.getByTestId('product-card-1');
    await expect(product1.getByTestId('product-name'))
        .toHaveText('Product A');

    await expect(product1.getByTestId('product-price'))
        .toHaveText('$19.99');

    const product2 = page.getByTestId('product-card-2');
    await expect(product2.getByTestId('product-name'))
        .toHaveText('Product B');

    await expect(product2.getByTestId('product-price'))
        .toHaveText('$29.99');

    const product3 = page.getByTestId('product-card-3');
    await expect(product3.getByTestId('product-name'))
        .toHaveText('Product C');

    await expect(product3.getByTestId('product-price'))
        .toHaveText('$39.99');

    await page.getByTestId('nav-home').click();
    await page.getByTestId('nav-products').click();
    await page.getByTestId('nav-contact').click();

    await page.getByTestId('footer-button').click();



});

test('Verify Locators Practice Local Server', async ({ page }) => {

    await page.goto('http://127.0.0.1:5500/tests/app.html');

    await expect(page.getByRole('heading', { name: 'PlaywrightPractice' })).toBeVisible();

    // 1. getByRole() Locators
    await expect(page.getByRole('heading', { name: '1. getByRole() Locators' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Buttons' })).toBeVisible();
    await page.getByRole('button', { name: 'Primary Action' }).click();
    await page.getByRole('button', { name: 'Toggle Button', pressed: false }).click();
    await page.getByRole('button', { name: 'Div with button role' }).click();

    await expect(page.getByRole('heading', { name: 'Form Elements' })).toBeVisible();
    await page.getByRole('textbox', { name: 'Username:' }).fill('Nitu');
    await page.getByRole('checkbox', { name: 'Accept terms' }).check();

    await expect(page.getByRole('heading', { name: 'Navigation' })).toBeVisible();

    await expect(
        page.getByRole('menuitem', { name: 'Home' })
    ).toBeVisible();

    await expect(
        page.getByRole('menuitem', { name: 'Products' })
    ).toBeVisible();

    await expect(
        page.getByRole('menuitem', { name: 'Contact' })
    ).toBeVisible();


    // await expect(page.getByRole('alert')).toBeVisible();

    const alertMessage = page.getByRole('alert');
    await expect(alertMessage).toBeVisible();
    await expect(alertMessage).toContainText('This is an important alert message!');

    // 2. getByText() Locators

    await expect(
        page.getByRole('heading', {
            name: '2. getByText() Locators'
        })
    ).toBeVisible();

    await expect(
        page.getByText('2. getByText() Locators')
    ).toBeVisible();

    await expect(
        page.getByText('Locate elements by their text content.')
    ).toBeVisible();

    await expect(page.getByText('This paragraph contains some important text that you might want to locate. Another paragraph with colored text for demonstration.')).toBeVisible();

    await expect(
        page.getByText('This paragraph contains some important text that you might want to locate.')
    ).toBeVisible();

    await expect(
        page.getByText('Another paragraph with colored text for demonstration.')
    ).toBeVisible();

    await expect(page.getByText('important', { exact: true })).toBeVisible();

    await expect(page.getByText('colored text', { exact: true })).toBeVisible();

    // Locate first list item
    await expect(page.getByText('List item 1', { exact: true })).toBeVisible();

    // Locate second list item
    await expect(page.getByText('List item 2 with', { exact: false })).toBeVisible();

    // Locate third list item
    await expect(page.getByText('Special: Unique text identifier', { exact: true })).toBeVisible();

    // Locate nested link text
    await expect(page.getByText('link', { exact: true })).toBeEnabled();

    await page.getByText('Submit Form', { exact: true }).click();

    // 3. getByLabel() Locators

    await expect(page.getByRole('heading', { name: '3. getByLabel() Locators' })).toBeVisible();

    // 1. Explicitly associated label
    await page.getByLabel('Email Address:').fill('test@gmail.com');

    // 2. Implicitly associated label
    await page.getByLabel('Password:').fill('Test@123');

    // 3. Using aria-labelledby
    await page.getByLabel('Your Age:').fill('30');

    // 4. Radio buttons
    await page.getByLabel('Standard').check();

    await expect(page.getByLabel('Standard')).toBeChecked();

    await page.getByLabel('Express').check();

    await expect(page.getByLabel('Express')).toBeChecked();

    // 4. getByPlaceholder() Locators
    await expect(page.getByRole('heading', { name: '4. getByPlaceholder() Locators' })).toBeVisible();

    await page.getByPlaceholder('Enter your full name').fill('Test User');
    await page.getByPlaceholder('Phone number (xxx-xxx-xxxx)').fill('9876543210');
    await page.getByPlaceholder('Type your message here...').fill('This is a test message.');
    await page.getByPlaceholder('Search products...').fill('Test Product');

    await page.getByRole('button', { name: 'Search' }).click();

    // 5. getByAltText() Locators
    await expect(page.getByRole('heading', { name: '5. getByAltText() Locators' })).toBeVisible();

    await expect(page.getByAltText('logo image')).toBeVisible();

    // 6. getByTitle() Locators
    await expect(page.getByRole('heading', { name: '6. getByTitle() Locators' })).toBeVisible();

    // Home link
    const home = page.getByTitle('Home page link');
    await expect(home).toBeVisible();
    await home.hover();

    // HTML abbreviation
    const html = page.getByTitle('HyperText Markup Language');
    await expect(html).toBeVisible();
    await html.hover();

    // Span tooltip
    const tooltip = page.getByTitle('Tooltip text');
    await expect(tooltip).toBeVisible();
    await tooltip.hover();


    // 7. getByTestId() Locators
    await expect(page.getByRole('heading', { name: '7. getByTestId() Locators' })).toBeVisible();

    // Profile Name
    const profileName = page.getByTestId('profile-name');
    await expect(profileName).toHaveText('John Doe');

    // Profile Email
    const profileEmail = page.getByTestId('profile-email');
    await expect(profileEmail).toHaveText('john.doe@example.com');

    // Edit Profile Button
    const editButton = page.getByTestId('edit-profile-btn');
    await expect(editButton).toBeVisible();
    await editButton.click();

    const productNames = page.getByTestId('product-name');

    await expect(productNames).toHaveCount(3);
    await expect(productNames.nth(0)).toHaveText('Product A');
    await expect(productNames.nth(1)).toHaveText('Product B');
    await expect(productNames.nth(2)).toHaveText('Product C');
    await expect(productNames.first()).toHaveText('Product A');
    await expect(productNames.last()).toHaveText('Product C');

    const product1 = page.getByTestId('product-card-1');
    await expect(product1.getByTestId('product-name'))
        .toHaveText('Product A');

    await expect(product1.getByTestId('product-price'))
        .toHaveText('$19.99');

    const product2 = page.getByTestId('product-card-2');
    await expect(product2.getByTestId('product-name'))
        .toHaveText('Product B');

    await expect(product2.getByTestId('product-price'))
        .toHaveText('$29.99');

    const product3 = page.getByTestId('product-card-3');
    await expect(product3.getByTestId('product-name'))
        .toHaveText('Product C');

    await expect(product3.getByTestId('product-price'))
        .toHaveText('$39.99');

    await page.getByTestId('nav-home').click();
    await page.getByTestId('nav-products').click();
    await page.getByTestId('nav-contact').click();

    await page.getByTestId('footer-button').click();



});




