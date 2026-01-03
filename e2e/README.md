# E2E Tests with Playwright

This directory contains End-to-End (E2E) tests for the Spanish Flashcards application using Playwright.

## Test Coverage

### Home Page Tests (`home-page.spec.ts`)
- ✅ Displays title and welcome message
- ✅ Shows all three navigation buttons (Study Mode, Quiz Mode, Stats Page)
- ✅ Navigation to each mode works correctly
- ✅ Button colors are correct (green, red, blue)

### Category Selection Tests (`category-selection.spec.ts`)
- ✅ Displays study mode title
- ✅ Shows all three categories (Animals, Food, Verbs)
- ✅ Navigation to each category study page
- ✅ Back to home button functionality
- ✅ Works for both study and quiz modes

### Study Mode Tests (`study-mode.spec.ts`)
- ✅ Displays study page with correct category
- ✅ Shows progress indicator (Card X of Y)
- ✅ Displays flashcard with Spanish word initially
- ✅ Shows hint text on front of card
- ✅ Card flips when clicked
- ✅ Shows English translation after flipping
- ✅ Right and Wrong buttons appear after flipping
- ✅ Button colors are correct (green for right, red for wrong)
- ✅ Navigates to next card when buttons are clicked
- ✅ Resets card flip state after answering
- ✅ Completes study session and shows completion message
- ✅ Tracks incorrect answers and displays count
- ✅ Back to categories button works
- ✅ Works with different categories

### Stats Page Tests (`stats-page.spec.ts`)
- ✅ Displays stats page
- ✅ Back to home button works

## Running Tests

### Run all tests
```bash
npm run test:e2e
```

### Run tests in UI mode (interactive)
```bash
npm run test:e2e:ui
```

### Run tests in headed mode (see browser)
```bash
npm run test:e2e:headed
```

### Run specific test file
```bash
npx playwright test e2e/home-page.spec.ts
```

### Run tests in specific browser
```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

## Test Configuration

Tests are configured in `playwright.config.ts`:
- **Base URL**: `http://localhost:5173`
- **Browsers**: Chromium, Firefox, WebKit
- **Auto-start dev server**: Tests automatically start the Vite dev server
- **Retries**: 2 retries on CI, 0 locally
- **Parallel execution**: Enabled

## Test Structure

Each test file follows this structure:
1. `test.describe()` - Groups related tests
2. `test.beforeEach()` - Setup before each test
3. `test()` - Individual test cases

## Writing New Tests

When adding new features, add corresponding E2E tests:

1. Create a new test file in `e2e/` directory
2. Import `test` and `expect` from `@playwright/test`
3. Use descriptive test names
4. Follow the existing test patterns
5. Test both positive and negative scenarios

## Debugging Tests

### Run tests in debug mode
```bash
npx playwright test --debug
```

### Run specific test in debug mode
```bash
npx playwright test e2e/study-mode.spec.ts --debug
```

### Use Playwright Inspector
```bash
PWDEBUG=1 npx playwright test
```

## CI/CD Integration

The tests are configured to:
- Run automatically on CI
- Retry failed tests twice
- Generate HTML reports
- Capture traces on failure

