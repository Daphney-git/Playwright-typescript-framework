import {test as baseTest} from '../fixtures/pom-fixture';
import CommonUtils from '../utils/Commonutils';

type CommonUtilsFixtures = {
    commonUtils: CommonUtils;
    
}
export const test = baseTest.extend<CommonUtilsFixtures>({
commonUtils:async({},use)=>
{
 use(new CommonUtils());
}
});

