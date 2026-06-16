const { test, expect } = require('@playwright/test');

test('Practice Login Test on a real open sandbox', async ({ page }) => {
  // 1. Go to a secure but open practice testing site
  await page.goto('https://the-internet.herokuapp.com/login');

  // 2. These selectors match the actual HTML attributes of this practice page
  await page.locator('#username').fill('tomsmith');
  await page.locator('#password').fill('SuperSecretPassword!');

  // 3. Click the login submit button
  await Promise.all([
    page.waitForNavigation({ waitUntil: 'commit' }), 
    page.getByRole('button', { name: /🔑 login/i }).click()
  ]);

  // 4. Verify that the success alert message appears on screen
  const flashMessage = page.locator('#flash');
  await expect(flashMessage).toContainText('You logged into a secure area!');
});