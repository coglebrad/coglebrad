import { defineConfig, devices, PlaywrightTestConfig } from "@playwright/test";    

const config : PlaywrightTestConfig = {
    testDir: './tests',
    testMatch:['**/*.test.ts'],
    projects:[
        {
            name: "chrome",
            use: {
                ...devices["Desktop Chrome"]
            }
        },
        {
            name:"firefox",
            use: {
                ...devices["Desktop Firefox"]
            }
        }
    ],
    use: {
        screenshot: 'on'
    },
    reporter: [['html',{'open':'never'}]],
}

export default config;