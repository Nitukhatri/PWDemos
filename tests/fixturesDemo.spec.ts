import {test} from '../fixtures/loginFixture';


test('ClickProduct' , async ({loggedinPage}) =>{

await loggedinPage.locator('#item_4_title_link').click();
await loggedinPage.waitForTimeout(5000);

});



