import { test, expect } from '@playwright/test';

test('Google page title verification', async ({ page }) => {
  await page.goto('https://www.google.com/', { waitUntil: 'domcontentloaded' });

  await expect(page).toHaveTitle('Google');
});
  


// search using the search bar and verify the results page title


