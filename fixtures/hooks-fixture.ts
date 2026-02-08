import {test as baseTest} from "../fixtures/common-fixture";
export {expect} from "@playwright/test";

type HooksFixturesType={
    gotoUrl:void;
    logout:void;
};

export const test = baseTest.extend<HooksFixturesType>({
    gotoUrl:async({loginPage },use)=>
    {
      await loginPage.gotoOrangeHRM();
      await use(); //code is added after each hook
    },
    logout:async({userPage},use)=>
    {
        await use(); //code is added after each hook
        await userPage.logout();
    }
});