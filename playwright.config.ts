import { defineConfig, devices } from '@playwright/test';


export default defineConfig({
  testDir: './tests',

  timeout:60*1000,
  
  fullyParallel: true,

  forbidOnly: !!process.env.CI,

  retries:1, 

  workers: process.env.CI ? 1 : undefined,

  reporter: [['html',{outputFolder:'./reports/html',open:'never'}]],

  use: {

    headless:false,
    viewport: { width: 1920, height: 1080 }, 
    ignoreHTTPSErrors: true,
    video: 'on',


  },


  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },

   
  ],

 
});
