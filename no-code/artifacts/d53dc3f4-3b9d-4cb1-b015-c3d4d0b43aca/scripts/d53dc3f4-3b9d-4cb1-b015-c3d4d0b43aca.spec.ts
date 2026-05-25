import { test, expect } from '@playwright/test';

test.describe('Create Lead in Leaftaps Application', () => {

  test('Verify user can create a new lead successfully', async ({ page }) => {
    // When I enter username as "Democsr2"
    await page.getByLabel('Username').fill('Democsr2');
    // And I enter password as "crmsfa"
    await page.getByLabel('Password').fill('crmsfa');
  });
});
