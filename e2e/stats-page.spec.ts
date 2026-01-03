import { test, expect } from '@playwright/test';

test.describe('Stats Page', () => {
  test('should display stats page', async ({ page }) => {
    await page.goto('/stats');
    
    await expect(page.locator('h1')).toHaveText('Statistics');
    await expect(page.locator('p')).toContainText('Statistics tracking will be implemented in Phase 5');
  });

  test('should have back to home button', async ({ page }) => {
    await page.goto('/stats');
    
    const backButton = page.getByRole('link', { name: 'Back to Home' });
    await expect(backButton).toBeVisible();
    
    await backButton.click();
    await expect(page).toHaveURL('/');
  });
});

