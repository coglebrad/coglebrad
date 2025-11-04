import { test, expect } from '../fixtures/pagesFixture';


test.describe('E2E Register and Login successfully', async () => {

    test('Register', async ({ page, landingPage, registerPage }) => {
        await page.goto('https://ecommerce-playground.lambdatest.io/index.php?route=common/home');

        landingPage.navigateToRegisterPage();

        registerPage.enterFirstName('Brad','Cogle','brad.cogle@gmails','07680007889','password','confirmpassword');


        await page.waitForTimeout(8000);

    })
})