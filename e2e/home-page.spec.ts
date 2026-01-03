import { test, expect } from '@playwright/test';

test.describe('Home Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should display the home page with title and welcome message', async ({ page }) => {
    await expect(page.locator('h1')).toHaveText('Spanish Flashcards');
    await expect(page.locator('.welcome-message')).toContainText('Welcome! Choose a mode to start learning Spanish vocabulary.');
  });

  test('should have three navigation buttons', async ({ page }) => {
    const studyButton = page.getByRole('link', { name: 'Study Mode' });
    const quizButton = page.getByRole('link', { name: 'Quiz Mode' });
    const statsButton = page.getByRole('link', { name: 'Stats Page' });

    await expect(studyButton).toBeVisible();
    await expect(quizButton).toBeVisible();
    await expect(statsButton).toBeVisible();
  });

  test('should navigate to study mode when Study Mode button is clicked', async ({ page }) => {
    await page.getByRole('link', { name: 'Study Mode' }).click();
    await expect(page).toHaveURL('/study');
    await expect(page.locator('h1')).toHaveText('Study Mode');
  });

  test('should navigate to quiz mode when Quiz Mode button is clicked', async ({ page }) => {
    await page.getByRole('link', { name: 'Quiz Mode' }).click();
    await expect(page).toHaveURL('/quiz');
    await expect(page.locator('h1')).toHaveText('Quiz Mode');
  });

  test('should navigate to stats page when Stats Page button is clicked', async ({ page }) => {
    await page.getByRole('link', { name: 'Stats Page' }).click();
    await expect(page).toHaveURL('/stats');
    await expect(page.locator('h1')).toHaveText('Statistics');
  });

  test('should have correct button colors', async ({ page }) => {
    const studyButton = page.getByRole('link', { name: 'Study Mode' });
    const quizButton = page.getByRole('link', { name: 'Quiz Mode' });
    const statsButton = page.getByRole('link', { name: 'Stats Page' });

    // Check that buttons have the expected background colors
    await expect(studyButton).toHaveCSS('background-color', 'rgb(34, 197, 94)'); // green
    await expect(quizButton).toHaveCSS('background-color', 'rgb(239, 68, 68)'); // red
    await expect(statsButton).toHaveCSS('background-color', 'rgb(59, 130, 246)'); // blue
  });
});

