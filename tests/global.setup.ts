import {test} from "../fixtures/common-fixture";
import { expect } from "@playwright/test";
test('Global setup test',{
    tag:['@UI','@UAT']},
    async({page,loginPage,dashboardPage,commonUtils})=>
{
 const decryptDatausername = commonUtils.decryptData(process.env.USER_NAME!);//! is used to tell its not an undefined value
 const decryptDatapassword = commonUtils.decryptData(process.env.PASSWORD!);
 console.log("Decrypted username: "+decryptDatausername);
 console.log("Decrypted password: "+decryptDatapassword);

 await loginPage.gotoOrangeHRM();
 await loginPage.loginToOrangeHRM(decryptDatausername,decryptDatapassword);
 await page.waitForURL("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index");
 await expect(page).toHaveTitle("OrangeHRM");

 await page.context().storageState({path:'./playwright/.auth/auth.json'});
});