import { Page, expect } from '@playwright/test'


export default class RegisterPage {

    constructor(public page: Page) {
        this.page.waitForSelector('#account-register', { state: 'visible' });
    }

    async enterFirstName(firstName: string, lastName: string, email: string,telephone:string,password:string,confirmedPassword:string) {
        await this.page.getByPlaceholder('First Name').fill(firstName)
        await this.page.getByPlaceholder('Last Name').fill(lastName)
        await this.page.locator("#input-email").fill(email)
        await this.page.locator("#input-telephone").fill(telephone);
        await this.page.locator("#input-password").fill(password);
         await this.page.fill("#input-confirm", confirmedPassword);
         await this.page.click("//label[contains(text(),'Yes')]");
         await this.page.check("//*[@for='input-agree']");

    }


    async clickContinue() {
        await this.page.click("//input[@value='Continue']")
    }

}