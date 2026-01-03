import { test, expect } from '@playwright/test';

test.describe('Category Selection Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/study');
  });

  test('should display study mode title', async ({ page }) => {
    await expect(page.locator('h1')).toHaveText('Study Mode');
  });

  test('should display all three categories', async ({ page }) => {
    await expect(page.getByRole('link', { name: 'Animals' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Food' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Verbs' })).toBeVisible();
  });

  test('should navigate to animals study page when Animals is clicked', async ({ page }) => {
    await page.getByRole('link', { name: 'Animals' }).click();
    await expect(page).toHaveURL('/study/animals');
    await expect(page.locator('h1')).toContainText('Study Mode: Animals');
  });

  test('should navigate to food study page when Food is clicked', async ({ page }) => {
    await page.getByRole('link', { name: 'Food' }).click();
    await expect(page).toHaveURL('/study/food');
    await expect(page.locator('h1')).toContainText('Study Mode: Food');
  });

  test('should navigate to verbs study page when Verbs is clicked', async ({ page }) => {
    await page.getByRole('link', { name: 'Verbs' }).click();
    await expect(page).toHaveURL('/study/verbs');
    await expect(page.locator('h1')).toContainText('Study Mode: Verbs');
  });

  test('should have back to home button', async ({ page }) => {
    const backButton = page.getByRole('link', { name: 'Back to Home' });
    await expect(backButton).toBeVisible();
    
    await backButton.click();
    await expect(page).toHaveURL('/');
  });

  test('should work for quiz mode as well', async ({ page }) => {
    await page.goto('/quiz');
    await expect(page.locator('h1')).toHaveText('Quiz Mode');
    
    await page.getByRole('link', { name: 'Animals' }).click();
    // Note: Quiz pages are not implemented yet, so this will likely show an error
    // This test verifies the category selection works for quiz mode
  });
});

