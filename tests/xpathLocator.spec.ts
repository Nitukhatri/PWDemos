import { test, expect, Locator } from '@playwright/test';

test('XPath Locator Practice', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    await expect(page.getByRole('heading', { name: 'Automation Testing Practice' })).toBeVisible();
    await page.getByRole('link', { name: 'PlaywrightPractice' }).click();

    await expect(page.getByRole('heading', { name: 'PlaywrightPractice' })).toBeVisible();

    await expect(page.getByRole('heading', { name: 'Static Web Table' })).toBeVisible();


    // 1. Locate all data rows (exclude header row)
    const rows = page.locator("//table[@name='BookTable']//tbody/tr[position()>1]");

    // 2. Verify total number of rows (excluding header row)
    await expect(rows).toHaveCount(6);

    // 3. Fetch all Book Names
    const bookNames = await page.locator("//table[@name='BookTable']//tbody/tr[position()>1]/td[position()=1]").allTextContents();

    console.log('Book Names:', bookNames);

    await expect(page.locator("//table[@name='BookTable']//tbody/tr[position()>1]/td[1]"))
        .toHaveText([
            'Learn Selenium',
            'Learn Java',
            'Learn JS',
            'Master In Selenium',
            'Master In Java',
            'Master In JS'
        ]);

    // 4. Fetch and verify Authors
    const authors = await page.locator("//table[@name='BookTable']//tbody/tr[position()>1]/td[2]").allTextContents();

    console.log('Authors:', authors);

    expect(authors).toEqual([
        'Amit',
        'Mukesh',
        'Animesh',
        'Mukesh',
        'Amod',
        'Amit'
    ]);

    // 5. Fetch and verify Subjects
    const subjects = await page.locator("//table[@name='BookTable']//tbody/tr[position()>1]/td[3]").allTextContents();

    console.log('Subjects:', subjects);

    expect(subjects).toEqual([
        'Selenium',
        'Java',
        'Javascript',
        'Selenium',
        'JAVA',
        'Javascript'
    ]);

    // 6. Fetch and verify Prices
    const prices = await page.locator("//table[@name='BookTable']//tbody/tr[position()>1]/td[4]").allTextContents();

    console.log('Prices:', prices);

    expect(prices).toEqual([
        '300',
        '500',
        '300',
        '3000',
        '2000',
        '1000'
    ]);


    console.log('----------------------------------------------');

    const headers = await page.locator("//table[@name='BookTable']//tbody//tr//th").allTextContents();

    // headers.forEach((header, index) => {
    //     console.log(`Header ${index}: ${header}`);
    // })

    //headers.forEach(async (header) => {

    //    console.log(`Header: ${header}`);

    for (let header = 1; header <= 4; header++) {

        console.log(await page.locator("//table[@name='BookTable']//tbody//tr//th[position()= " + header + "]").allTextContents());
        console.log(await page.locator("//table[@name='BookTable']//tbody/tr[position()>1]/td[position()= " + header + "]").allTextContents());

    }

    // headers.forEach(async (header, index) => {

    //     console.log(`Header: ${header}`);


    //     const values = await page.locator(
    //         `//table[@name='BookTable']//tbody/tr[position()>1]/td[position()=${index + 1}]`
    //     ).allTextContents();

    //     console.log(values);

    // });

for(const [index, header] of headers.entries()){
    
//        console.log(`Header: ${header}`);
//        console.log(`Header ${index+1}: ${header}`);

        const values = await page.locator(
             `//table[@name='BookTable']//tbody/tr[position()>1]/td[position()=${index + 1}]`
         ).allTextContents();

         console.log(`Values for ${header}:`, values);
    }


    console.log('----------------------------------------------');

//    console.log((await page.locator(`//table[@name='BookTable']//tbody//tr`).allTextContents()).map(row => row.trim()));

const rowsLocator: Locator =  page.locator(
    `//table[@name='BookTable']//tbody//tr`
);

const rowsData = await rowsLocator.allTextContents();

console.log(rowsData.map(row => row.replace(/\s+/g, ' ').trim()));


const rowCount = await rowsLocator.count();

expect(rowCount).toBeGreaterThan(0);

console.log(`Total Rows: ${rowCount}`);

console.log(await rowsLocator.first().textContent());
console.log(await rowsLocator.nth(1).textContent());
console.log(await rowsLocator.last().textContent());

});


test('XPath Axes and Operators Practice', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    // 1. SELF AXIS
    const self = page.locator("//td[normalize-space()='Learn Java']/self::td");
    console.log('Self:', await self.allTextContents());


    // 2. PARENT AXIS
    const parent = page.locator("//td[normalize-space()='Learn Java']/parent::tr");
    console.log('Parent:', await parent.allTextContents());


    // 3. CHILD AXIS
    const child = page.locator("//tr[td[normalize-space()='Learn Java']]/child::td");
    console.log('Child:', await child.allTextContents());


    // 4. ANCESTOR AXIS
    const ancestor = page.locator("//td[normalize-space()='Learn Java']/ancestor::table");
    console.log('Ancestor:', await ancestor.count());


    // 5. DESCENDANT AXIS
    const descendant = page.locator("//table[@name='BookTable']/descendant::td");
    console.log('Descendant:', await descendant.allTextContents());


    // 6. FOLLOWING-SIBLING AXIS
    const followingSibling = page.locator(
        "//td[normalize-space()='Learn Java']/following-sibling::td"
    );
    console.log('Following sibling:', await followingSibling.allTextContents());


    // 7. PRECEDING-SIBLING AXIS
    const precedingSibling = page.locator(
        "//td[normalize-space()='Learn Java']/preceding-sibling::td"
    );
    console.log('Preceding sibling:', await precedingSibling.allTextContents());


    // 8. FOLLOWING AXIS
    const following = page.locator(
        "//td[normalize-space()='Learn Java']/following::td"
    );
    console.log('Following:', await following.allTextContents());


    // 9. PRECEDING AXIS
    const preceding = page.locator(
        "//td[normalize-space()='Learn Java']/preceding::td"
    );
    console.log('Preceding:', await preceding.allTextContents());


    // 10. ATTRIBUTE AXIS
    const attribute = page.locator(
        "//table[@name='BookTable']/child::tbody/child::tr/child::td[@*]"
    );
    console.log('Attribute:', await attribute.count());


    // 11. NAMESPACE AXIS
    // Rarely used in normal HTML automation.
    // Usually relevant to XML documents.


    // OPERATORS

    // AND operator
    const andOperator = page.locator(
        "//td[@name='BookName' and normalize-space()='Learn Java']"
    );
    console.log('AND:', await andOperator.count());


    // OR operator
    const orOperator = page.locator(
        "//td[normalize-space()='Learn Java' or normalize-space()='Learn Selenium']"
    );
    console.log('OR:', await orOperator.allTextContents());


    // NOT operator
    const notOperator = page.locator(
        "//tr[td[not(normalize-space()='Learn Java')]]"
    );
    console.log('NOT:', await notOperator.count());


    // POSITION operator
    const position = page.locator(
        "//table[@name='BookTable']//tr[position()>1 and position()<4]"
    );
    console.log('Position:', await position.allTextContents());


    // LAST operator
    const last = page.locator(
        "(//table[@name='BookTable']//tr)[last()]"
    );
    console.log('Last row:', await last.allTextContents());


    // COMBINATION: AXES + OPERATORS
    const combination = page.locator(
        "//td[contains(normalize-space(),'Learn')]/following-sibling::td[position()=1]"
    );
    console.log('Combination:', await combination.allTextContents());

});
