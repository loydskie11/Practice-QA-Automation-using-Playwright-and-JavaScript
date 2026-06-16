const { test, expect } = require('@playwright/test');

test('local host log in test', async ({ page }) => {
  
  // go to your local app
  await page.goto('http://localhost:5173/login');

  // fill in the email and password fields with valid credentials
  await page.locator('#email').fill('student1@gmail.com');
  await page.locator('#password').fill('student123');

  // click the login button 
  await page.locator('button[type="submit"]').click();

  // ensure url has changed to the dashboard/app page
  await expect(page).toHaveURL('http://localhost:5173/app');
  
});