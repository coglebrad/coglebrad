import {Page, expect} from '@playwright/test'

export default class LaningPage { 
    constructor(public page:Page){
    }

    async navigateToRegisterPage(){
        await expect(this.page.locator('//*/ul[@class="navbar-nav horizontal"]//span[contains(text(),"My account")]')).toBeVisible();
        await this.page.hover('//*/ul[@class="navbar-nav horizontal"]//span[contains(text(),"My account")]');
        await this.page.click('//*/ul[@class="navbar-nav horizontal"]//span[contains(text(),"Register")]');
        await expect(this.page.locator('h1')).toHaveText('Register Account');
    }



}