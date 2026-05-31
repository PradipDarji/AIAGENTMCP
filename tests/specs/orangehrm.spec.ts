import { test, expect } from '@playwright/test';

test('OrangeHRM login, get title, and logout', async ({ page }) => {
  // Navigate to login page
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  
  // Credentials from login page
  const username = 'Admin';
  const password = 'admin123';
  
  // Fill in login credentials
  await page.fill('input[name="username"]', username);
  await page.fill('input[name="password"]', password);
  
  // Click login button
  await page.click('button[type="submit"]');
  
  // Wait for navigation to complete
  await page.waitForURL('**/dashboard**', { timeout: 5000 });
  
  // Get and log the page title
  const pageTitle = await page.title();
  console.log(`Page Title after login: ${pageTitle}`);
  expect(pageTitle).toBeTruthy();
  
  // Verify we're on dashboard
  await expect(page).toHaveURL(/.*dashboard.*/);
  
  // Click on user profile dropdown to logout
  const userDropdown = page.locator('[class*="header"] img, [class*="profile"] img').first();
  await userDropdown.click();
  
  // Wait for logout option to appear and click it
  const logoutButton = page.locator('a:has-text("Logout"), button:has-text("Logout")');
  await logoutButton.click();
  
  // Verify we're back at login page
  await page.waitForURL('**/login**', { timeout: 5000 });
  await expect(page).toHaveURL(/.*login.*/);
  
  console.log('Logout successful');
});
