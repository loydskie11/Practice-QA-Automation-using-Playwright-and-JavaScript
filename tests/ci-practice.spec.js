const { test, expect } = require('@playwright/test');

test('CI Pipeline Test: Verify Swag Labs is live', async ({ page }) => {
  // use sandbox environmement to practice CI/CD pipeline testing
  await page.goto('https://www.saucedemo.com/');
  await expect(page).toHaveTitle(/Swag Labs/);
});