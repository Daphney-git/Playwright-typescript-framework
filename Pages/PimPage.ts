import { Locator,Page } from "@playwright/test";

export class PimPage {

    readonly page:Page;
    readonly addpimButton:Locator;
    readonly firstNameTextBox:Locator;
    readonly middleNameTextBox:Locator;
    readonly lastNameTextBox:Locator;
    readonly saveButton:Locator;
    readonly newEmployeeHeading:Locator;

    constructor(page:Page)
    {
        this.page=page;
        this.addpimButton=page.getByRole('button', { name: ' Add' });
        this.firstNameTextBox=page.getByRole('textbox', { name: 'First Name' });
        this.middleNameTextBox=page.getByRole('textbox', { name: 'Middle Name' });
        this.lastNameTextBox=page.getByRole('textbox', { name: 'Last Name' });
        this.saveButton=page.getByRole('button', { name: 'Save' });
        this.newEmployeeHeading=page.locator("//div[@class='orangehrm-edit-employee-name']");
    }

    /**To add new employee to the application
     * 
     * @param firstName 
     * @param middleName 
     * @param lastName 
     */
    async addNewEmployee(firstName:string,middleName:string,lastName:string)
    {
        await this.addpimButton.click();
        await this.firstNameTextBox.fill(firstName);
        await this.middleNameTextBox.fill(middleName);
        await this.lastNameTextBox.fill(lastName);
        await this.saveButton.click();
    }
}