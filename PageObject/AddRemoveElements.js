import {test, expect} from '@playwright/test';

class AddRemoveElements {
    constructor(page){
        this.page = page
        this.AddRemoveElementsEndpoint = '/add_remove_elements'
    }

    async gotopage(){
        await this.page.goto(this.AddRemoveElementsEndpoint)
    }
}

module.exports = { AddRemoveElements }