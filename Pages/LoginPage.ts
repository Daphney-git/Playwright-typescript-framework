import { Locator,  Page } from "@playwright/test";

export class LoginPage
{
    readonly page:Page;
    readonly usernameInput:Locator;
    readonly passwordInput:Locator;
    readonly loginButton:Locator;
    readonly errorMessage: Locator;

    //parametrized constructor of Page
    constructor(page:Page)
    {
        this.page=page;
        this.usernameInput=page.locator("//input[@name='username']"); // Example locator, replace with actual selector
        this.passwordInput=page.getByRole('textbox', { name: 'Password' });
        this.loginButton=page.getByRole('button', { name: 'Login' });
        this.errorMessage = page.locator("//p[text()='Invalid credentials']"); // Example locator, replace with actual selector
    }// /*** / this is used for display of comments in when we hover over the function name
    /** open the application */
    async gotoOrangeHRM()
    {
        await this.page.goto(process.env.BASE_URL!);
    }
/**
 * login to the application using the credentials provided in the parameter
 * @param username 
 * @param password 
 */
    async loginToOrangeHRM(username:string,password:string)
    {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
}