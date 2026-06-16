const { test, expect } = require('@playwright/test');

test('Swag Labs: Successful user login and product page validation', async ({ page }) => {
  
  // go to sandbox web app
  await page.goto('https://www.saucedemo.com/');

  // fill in the username and password fields with valid credentials
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');

  // click the login button 
  await page.locator('[data-test="login-button"]').click();

  // ensure url has changed
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

  // validate that the product page is displayed by checking for the presence of the header title
  const headerTitle = page.locator('[data-test="title"]');
  await expect(headerTitle).toBeVisible();
  await expect(headerTitle).toHaveText('Products');

  module.exports = defineConfig({

    webServer: {
        command: 'npm run dev',             
        url: 'http://localhost:5173',      
        reuseExistingServer: !process.env.CI,
    },
  });
  
});