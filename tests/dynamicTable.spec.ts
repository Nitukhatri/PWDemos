import { test , expect , Locator} from '@playwright/test';

test('Dynaimc Table Handle', async ({page}) => {

    await page.goto('https://practice.expandtesting.com/dynamic-table');

    const table : Locator = page.locator("table.table tbody");
    await expect (table).toBeVisible();

    // Select all the rows, then find number of rows

    const rows : Locator[] = await table.locator('tr').all();
    console.log('Number of rows in a table : ', rows.length);
    expect(rows).toHaveLength(4);

    // Step 1 : for chrome process get value of CPU Load
    // Read each row o check chrome presence

    let cpuLoad='';

    for(const row of rows){
    const processName : string = await row.locator('td').nth(0).innerText();
    if(processName=='Chrome'){
       // cpuLoad = await row.locator(`td:has.text("%")`).innerText();   // JS code
            cpuLoad = await row.locator('td').nth(1).innerText(); 
       console.log('CPU Load of Chrome : ',cpuLoad);
           break;
    }
}


//Step 2 : Compare it with in the yellow label.
let yellowtext : string = await page.locator("#chrome-cpu").innerText();
console.log("Chrome CPU load yellow box : ",yellowtext);

if(yellowtext.includes(cpuLoad)){
    console.log("CPU load of Chrome is equal.");
}
else{
    console.log("CPU load of Chrome is not equal.");
}

expect(yellowtext);

await page.waitForTimeout(10000);

});