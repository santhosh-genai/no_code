import { test, expect } from '@playwright/test';

test.describe('Given the user is on the Flight Booking homepage', () => {

  test('User searches for a one-way flight successfully', async ({ page }) => {
    // When the user selects "One-way" trip
    await page.getByRole('link', { name: 'A new way to enjoy Your culinary journey starts here' }).click();
  });
});
