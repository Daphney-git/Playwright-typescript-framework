import { Page,Locator } from "@playwright/test";

export class UserPage
{
    //This is a placeholder class for user related functionalities and locators
    //You can add methods and locators related to user management here in the future
readonly page:Page;
readonly userMenuButton:Locator;
readonly logoutButton:Locator;

constructor(page:Page)
{
    this.page=page;
    this.userMenuButton = page.locator("//p[@class='oxd-userdropdown-name']"); // Example locator, replace with actual selector
    this.logoutButton = page.locator("//a[text()='Logout']"); // Example locator, replace with actual selector

}


async logout()
{
    if (await this.userMenuButton.isVisible({ timeout: 3000 }).catch(() => false)) 
    {
    await this.userMenuButton.click();
    await this.logoutButton.click();
    }
}
}
