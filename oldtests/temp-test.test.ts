import {test} from "@playwright/test";
import { LoginPage } from "../Pages/LoginPage";

test('temp test',async({page})=>
{
 const loginpage = new LoginPage(page);
 await loginpage.gotoOrangeHRM();
 await loginpage.loginToOrangeHRM("Admin","admin123");
});