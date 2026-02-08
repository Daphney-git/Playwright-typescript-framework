import { expect } from "@playwright/test";
import {test} from "../fixtures/hooks-fixture";
import CommonUtils from "../utils/Commonutils";
import { UserPage } from "../Pages/UserPage";

/* test.beforeEach('Before each hook',async({page,loginPage,commonUtils})=>
{
 await loginPage.gotoOrangeHRM();
}); */
test('temp test 1',async({page,gotoUrl})=>
{
 /* const decryptDatausername = commonUtils.decryptData(process.env.USER_NAME!);//! is used to tell its not an undefined value
 const decryptDatapassword = commonUtils.decryptData(process.env.PASSWORD!);
 console.log("Decrypted username: "+decryptDatausername);
 console.log("Decrypted password: "+decryptDatapassword); */

 
 console.log(await page.title());
 /* await loginPage.loginToOrangeHRMn(decryptDatausername,decryptDatapassword); */
});

test('temp test 2',async({page,gotoUrl})=>
{
 //await loginPage.gotoOrangeHRM();
 await expect(page).toHaveTitle("OrangeHRM");
});

test('temp test 3',async({page,gotoUrl,logout})=>
{
 //await loginPage.gotoOrangeHRM();
 await expect(page).toHaveTitle("OrangeHRM");
});

/* test.afterEach('After each hook',async({userPage})=>
{
    await userPage.logout();
}); */