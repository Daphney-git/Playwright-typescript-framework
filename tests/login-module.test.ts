import {test, expect} from "../fixtures/hooks-fixture";
import loginModuleData from "../data/login-module-data.json";
import CommonUtils from "../utils/Commonutils";
import { log } from "node:console";
import { LeftNavigationPage } from "../Pages/LeftNavigationPage";

test.use({storageState:{
    cookies:[],
    origins:[]
}});
test.describe('Invalid cases for login module', { tag: ['@Invalid Login'],annotation:{type:'story link',description:'Invalid login scenarios'} }, ()=>{
    
test('verify the user who cannot login with invalid password',{
    tag:['@UI','@UAT'],annotation:{
        type:'Test Case Link', description:'This test case verifies that the user cannot login with invalid password'
    }},
    async({gotoUrl,loginPage,commonUtils,logout})=>
{
    const decryptDatausername = commonUtils.decryptData(process.env.USER_NAME!);//! is used to tell its not an undefined value
    await loginPage.loginToOrangeHRM(decryptDatausername,loginModuleData["wrong-password"]);
    await expect(loginPage.errorMessage).toHaveText(loginModuleData["invalid-credentials"]);
    await expect(loginPage.usernameInput).toBeVisible();
});

test('verify the user who cannot login with invalid username',{
    tag:['@UI','@UAT'],annotation:{
        type:'Test Case Link', description:'verify the user who cannot login with invalid username'
    }},
    async({gotoUrl,loginPage,commonUtils,logout})=>
{
    const decryptDatapassword = commonUtils.decryptData(process.env.PASSWORD!);//! is used to tell its not an undefined value
    await loginPage.loginToOrangeHRM(loginModuleData["wrong-username"],decryptDatapassword);
    await expect(loginPage.errorMessage).toHaveText(loginModuleData["invalid-credentials"]);
    await expect(loginPage.usernameInput).toBeVisible();
});

test('verify the user who cannot login with invalid username and password',{
    tag:['@UI','@UAT'],annotation:{
        type:'Test Case Link', description:'verify the user who cannot login with invalid username and password'
    }},
    async({gotoUrl,loginPage,commonUtils,logout})=>
{
    await loginPage.loginToOrangeHRM(loginModuleData["wrong-username"],loginModuleData["wrong-password"]);
    await expect(loginPage.errorMessage).toHaveText(loginModuleData["invalid-credentials"]);
    await expect(loginPage.usernameInput).toBeVisible();
});
});
test('verify the user who can login with valid credentials',
    {
    tag:['@VISUAL','@UAT','@DEV'],annotation:{
        type:'Test Case Link', description:'verify the user who can login with valid credentials'
    }},
    async({gotoUrl,loginPage,leftNavigationPage,commonUtils })=>
{
    const decryptDatausername = commonUtils.decryptData(process.env.USER_NAME!);//! is used to tell its not an undefined value
    const decryptDatapassword = commonUtils.decryptData(process.env.PASSWORD!);
    await loginPage.loginToOrangeHRM(decryptDatausername,decryptDatapassword);
    await expect(leftNavigationPage.orangeHRMLogo).toHaveScreenshot("orangeHRMLogo.png");
    await expect(leftNavigationPage.leftNavigationpanel).toHaveScreenshot("leftNavigationPanel.png");
});