import {test} from "../fixtures/pom-fixture";

test('temp test',async({loginPage})=>
{
 console.log(process.env.BASE_URL);
 console.log(process.env.USER_NAME);
 console.log(process.env.PASSWORD);
 await loginPage.gotoOrangeHRM();
 await loginPage.loginToOrangeHRMn("Admin","admin123");
});