import { test, expect } from '@playwright/test';

test.describe('Study Mode - Flashcard Functionality', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/study/animals');
  });

  test('should display the study page with correct category', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Study Mode: Animals');
  });

  test('should show progress indicator', async ({ page }) => {
    const progress = page.locator('.progress');
    await expect(progress).toBeVisible();
    await expect(progress).toContainText('Card 1 of');
  });

  test('should display flashcard with Spanish word initially', async ({ page }) => {
    const flashcard = page.locator('.flashcard');
    await expect(flashcard).toBeVisible();
    
    // Check that Spanish word is visible
    await expect(page.locator('.flashcard-front h2')).toBeVisible();
    const spanishText = await page.locator('.flashcard-front h2').textContent();
    expect(spanishText).toBeTruthy();
    expect(spanishText?.length).toBeGreaterThan(0);
  });

  test('should show hint text on front of card', async ({ page }) => {
    await expect(page.locator('.hint')).toContainText('Click to reveal translation');
  });

  test('should flip card when clicked', async ({ page }) => {
    const flashcard = page.locator('.flashcard');
    
    // Initially not flipped
    await expect(flashcard).not.toHaveClass(/flipped/);
    
    // Click to flip
    await flashcard.click();
    
    // Should be flipped
    await expect(flashcard).toHaveClass(/flipped/);
  });

  test('should show English translation after flipping', async ({ page }) => {
    await page.locator('.flashcard').click();
    
    // Wait for flip animation
    await page.waitForTimeout(300);
    
    // English word should be visible
    const englishText = await page.locator('.flashcard-back h2').textContent();
    expect(englishText).toBeTruthy();
    expect(englishText?.length).toBeGreaterThan(0);
  });

  test('should show Right and Wrong buttons after flipping', async ({ page }) => {
    // Buttons should not be visible initially
    await expect(page.getByRole('button', { name: /I got it right/i })).not.toBeVisible();
    await expect(page.getByRole('button', { name: /I got it wrong/i })).not.toBeVisible();
    
    // Flip the card
    await page.locator('.flashcard').click();
    await page.waitForTimeout(300);
    
    // Buttons should now be visible
    const rightButton = page.getByRole('button', { name: /I got it right/i });
    const wrongButton = page.getByRole('button', { name: /I got it wrong/i });
    
    await expect(rightButton).toBeVisible();
    await expect(wrongButton).toBeVisible();
  });

  test('should have correct button colors', async ({ page }) => {
    await page.locator('.flashcard').click();
    await page.waitForTimeout(300);
    
    const rightButton = page.getByRole('button', { name: /I got it right/i });
    const wrongButton = page.getByRole('button', { name: /I got it wrong/i });
    
    // Check button colors
    await expect(rightButton).toHaveCSS('background-color', 'rgb(34, 197, 94)'); // green
    await expect(wrongButton).toHaveCSS('background-color', 'rgb(239, 68, 68)'); // red
  });

  test('should navigate to next card when Right button is clicked', async ({ page }) => {
    // Get initial progress
    const initialProgress = await page.locator('.progress').textContent();
    
    // Flip and mark as correct
    await page.locator('.flashcard').click();
    await page.waitForTimeout(300);
    await page.getByRole('button', { name: /I got it right/i }).click();
    
    // Wait for next card to appear
    await page.waitForTimeout(500);
    
    // Progress should have updated
    const newProgress = await page.locator('.progress').textContent();
    expect(newProgress).not.toBe(initialProgress);
    expect(newProgress).toContain('Card 2 of');
  });

  test('should navigate to next card when Wrong button is clicked', async ({ page }) => {
    // Get initial progress
    const initialProgress = await page.locator('.progress').textContent();
    
    // Flip and mark as incorrect
    await page.locator('.flashcard').click();
    await page.waitForTimeout(300);
    await page.getByRole('button', { name: /I got it wrong/i }).click();
    
    // Wait for next card to appear
    await page.waitForTimeout(500);
    
    // Progress should have updated
    const newProgress = await page.locator('.progress').textContent();
    expect(newProgress).not.toBe(initialProgress);
    expect(newProgress).toContain('Card 2 of');
  });

  test('should reset card flip state after answering', async ({ page }) => {
    // Flip the card
    await page.locator('.flashcard').click();
    await page.waitForTimeout(300);
    await expect(page.locator('.flashcard')).toHaveClass(/flipped/);
    
    // Answer the question
    await page.getByRole('button', { name: /I got it right/i }).click();
    await page.waitForTimeout(500);
    
    // Next card should not be flipped
    await expect(page.locator('.flashcard')).not.toHaveClass(/flipped/);
  });

  test('should complete study session and show completion message', async ({ page }) => {
    // Navigate through all cards (assuming 4 cards in animals category)
    for (let i = 0; i < 4; i++) {
      await page.locator('.flashcard').click();
      await page.waitForTimeout(300);
      await page.getByRole('button', { name: /I got it right/i }).click();
      await page.waitForTimeout(500);
    }
    
    // Should show completion message
    await expect(page.locator('.completion-message h1')).toContainText('Study Session Complete!');
    await expect(page.locator('.completion-message p')).toContainText('You\'ve reviewed all');
  });

  test('should track incorrect answers and display count', async ({ page }) => {
    // Mark first card as wrong
    await page.locator('.flashcard').click();
    await page.waitForTimeout(300);
    await page.getByRole('button', { name: /I got it wrong/i }).click();
    await page.waitForTimeout(500);
    
    // Mark remaining cards as correct
    for (let i = 0; i < 3; i++) {
      await page.locator('.flashcard').click();
      await page.waitForTimeout(300);
      await page.getByRole('button', { name: /I got it right/i }).click();
      await page.waitForTimeout(500);
    }
    
    // Completion message should show incorrect count
    await expect(page.locator('.incorrect-count')).toContainText('You got 1 card wrong');
  });

  test('should have back to categories button', async ({ page }) => {
    const backButton = page.getByRole('link', { name: 'Back to Categories' });
    await expect(backButton).toBeVisible();
    
    await backButton.click();
    await expect(page).toHaveURL('/study');
  });

  test('should work with different categories', async ({ page }) => {
    // Test food category
    await page.goto('/study/food');
    await expect(page.locator('h1')).toContainText('Study Mode: Food');
    
    // Test verbs category
    await page.goto('/study/verbs');
    await expect(page.locator('h1')).toContainText('Study Mode: Verbs');
  });
});

