import { Locator, Page } from "@playwright/test";

export class LeftNavigationPage {


    readonly page:Page;
    readonly pimLink:Locator;
    readonly orangeHRMLogo:Locator;
    readonly leftNavigationpanel:Locator;

    constructor(page:Page)
    {
        this.page=page;
        this.pimLink=page.locator("//span[text()='PIM']");
        this.orangeHRMLogo=page.locator("//img[@alt='client brand banner']");
        this.leftNavigationpanel=page.locator("//nav[@class='oxd-navbar-nav']");
    }

    /**
     * to open the PIM link from left navigation menu
     */
    async OpenPIMLink()
    {
        await this.pimLink.click();
    }
}
