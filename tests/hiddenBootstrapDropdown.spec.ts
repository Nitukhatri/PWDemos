import { test, expect, Locator } from '@playwright/test';

test('Hidden Bootstrap Dropdown', async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
    await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/dashboard/);

    await page.getByText('PIM').click();

    await page.locator('form i').nth(2).click();
    await page.waitForTimeout(3000);

    const options: Locator = page.locator("div[role='listbox'] span");

    const count: number = await options.count();
    console.log("Number of otions in a dropdown : ", count);

    for (let i = 0; i < count; i++) {
        console.log(await options.nth(i).textContent());
    }

    // Select /Click an option

    for(let i=0; i<count ;i++){
        const text = await options.nth(i).innerText();
        
        if(text==='Automation Tester'){
            await options.nth(i).click();
            break;
        }
    }


    await page.waitForTimeout(5000);



});