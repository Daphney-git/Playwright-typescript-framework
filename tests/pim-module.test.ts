import {test,expect} from "../fixtures/hooks-fixture";
import pimdata from "../data/pim-module-data.json";

test('verify that new employee is successfully created under the PIM Module',
    {
    tag:['@UI','@UAT'],annotation:{
        type:'Test Case Link', description:'verify that new employee is successfully created under the PIM Module'
    }},
    async({gotoUrl,leftNavigationPage,pimPage})=>
{
    await test.step("open pim module",async()=>{
    await leftNavigationPage.OpenPIMLink();
    });
    await test.step("add new employee",async()=>{
    await pimPage.addNewEmployee(pimdata.first_name, pimdata.middle_name, pimdata.last_name);
    await expect(pimPage.newEmployeeHeading).toHaveText(`${pimdata.first_name} ${pimdata.last_name}`);
    });
});