import {test} from "../fixtures/pom-fixture";
import CommonUtils from "../utils/Commonutils";

test('temp test',async({loginPage})=>
{
 console.log(process.env.BASE_URL);
 console.log(process.env.USER_NAME);
 console.log(process.env.PASSWORD);
 const commonUtilsObj = new CommonUtils();
 commonUtilsObj.encryptData("Admin");
 commonUtilsObj.encryptData("admin123");
 console.log("username:"+commonUtilsObj.encryptData("Admin"));
 console.log("password:"+commonUtilsObj.encryptData("admin123"));
 const decryptDatausername = commonUtilsObj.decryptData(process.env.USER_NAME!);//! is used to tell its not an undefined value
 const decryptDatapassword = commonUtilsObj.decryptData(process.env.PASSWORD!);
 console.log("Decrypted username: "+decryptDatausername);
 console.log("Decrypted password: "+decryptDatapassword);
 //commonUtilsObj.decryptData("U2FsdGVkX1+Iu3F3v1j5c5n5K5Q9Y2J8wX5F1j5c5n5K5Q9Y2J8w==");
 await loginPage.gotoOrangeHRM();
 await loginPage.loginToOrangeHRMn(decryptDatausername,decryptDatapassword);
});