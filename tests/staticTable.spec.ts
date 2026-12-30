import { test, expect, Locator } from '@playwright/test';


test('Handle Static Table', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    const table: Locator = page.locator("table[name='BookTable'] tbody");
    await expect(table).toBeVisible();

    // count number of rows in a table

    const rows: Locator = table.locator("tr"); // return all the rowsincluding header
    await expect(rows).toHaveCount(7); // approach 1

    const rowCount: number = await rows.count();
    console.log("Number of rows in a table : ", rowCount);
    expect(rowCount).toBe(7); // approach 2

    // count number of headers/columms

    const columns: Locator = rows.locator("th");
    await expect(columns).toHaveCount(4); // approch 1

    const columnCount: number = await columns.count();
    console.log("number of columns/headers", columnCount);
    expect(columnCount).toBe(4); // approch 2

    // Read all data from 2nd row (index 2 means 3rd row including header)
    const secondRowCells: Locator = rows.nth(2).locator('td');
    const secondRowTexts: string[] = await secondRowCells.allInnerTexts();

    console.log("2nd Row data ", secondRowTexts);

    await expect(secondRowCells).toHaveText(['Learn Java', 'Mukesh', 'Java', '500']);

    console.log("Printing second row data.....");

    for (let text of secondRowTexts) {
        console.log(text);
    }

    // read all data from the table (excluding header)

    console.log('Printing all table data.....');
    const allRowData = await rows.all(); // get all row locators // all() returns array of locators

    for (let row of allRowData.slice(1)) // slice(1) --> skip header row 
    {
        const cols = await row.locator('td').allInnerTexts();
        console.log(cols.join('\t'));
    }

    // Print book names where author is Mukesh

    const mukeshBooks: string[] = [];

    for (let row of allRowData.slice(1)) // slice(1) --> skip header row 
    {
        const cells = await row.locator('td').allInnerTexts();
        const author = cells[1];
        const book = cells[0];

        if (author == 'Mukesh') {
            console.log(`${author} \t ${book}`);
            mukeshBooks.push(book);
        }
    }

    expect(mukeshBooks).toHaveLength(2); // Assertion

    // Calculation total price of all books

    let totalPrice: number = 0;
    for (let row of allRowData.slice(1)) {
        const cells = await row.locator('td').allInnerTexts();
        const price = cells[3];

        totalPrice = totalPrice + parseInt(price);

    }
    console.log('Total Price : ', totalPrice);
    expect(totalPrice).toBe(7100); // Assertion



});