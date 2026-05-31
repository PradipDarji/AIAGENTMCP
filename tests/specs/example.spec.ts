import { test, expect } from '@playwright/test';

test('example test', async ({ page }) => {
  await page.goto('https://example.com');
  const title = page.locator('title');
  await expect(title).toContainText('Example Domain');
});

test('example with multiple assertions', async ({ page }) => {
  await page.goto('https://example.com');
  
  // Check if heading exists
  const heading = page.locator('h1');
  await expect(heading).toBeVisible();
  await expect(heading).toContainText('Example Domain');
  
  // Check if description paragraph exists
  const description = page.locator('p');
  await expect(description).toBeVisible();
});
