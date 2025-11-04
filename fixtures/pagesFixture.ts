import {test as base} from '@playwright/test'
import LaningPage from '../pages/landingPage'
import RegisterPage from '../pages/registerPage'

type testPages = {
    landingPage:LaningPage,
    registerPage:RegisterPage
}

const testFunctions = base.extend<testPages>({
    landingPage: async ({page},use) => {
        await use(new LaningPage(page));
    },
    registerPage: async ({page},use) => {
        await use(new RegisterPage(page));
    }
})

export const test = testFunctions
export const expect = testFunctions.expect
