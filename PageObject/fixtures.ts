import { Page, test as base, expect, Page} from '@playwright/test';
import { AddRemoveElements } from './AddRemoveElements';


type pageObjects = {
    page : Page
    addremoveelements: AddRemoveElements;  
}

export const test = base.extend<pageObjects>({
    addremoveelements: async ({page}, use) => {
        const addremoveelements = new AddRemoveElements(page);
        use(addremoveelements);
    },
});
