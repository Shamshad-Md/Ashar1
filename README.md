# Spanish Flashcards Web App

A front-end-only flashcards web application to help users learn Spanish vocabulary. Built using **Vite**, **React**, and **TypeScript**.

## Features

- **Study Mode**: Flip through flashcards to learn Spanish vocabulary
- **Quiz Mode**: Test your knowledge with multiple choice and fill-in-the-blank quizzes
- **Statistics**: Track your progress and accuracy
- **Categories**: Study by category (Animals, Food, Verbs)

## Tech Stack

- React 18
- TypeScript
- Vite
- React Router DOM
- Playwright (E2E Testing)

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to the URL shown in the terminal (typically `http://localhost:5173`)

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

### Run E2E Tests

```bash
# Run all tests
npm run test:e2e

# Run tests in UI mode (interactive)
npm run test:e2e:ui

# Run tests in headed mode (see browser)
npm run test:e2e:headed
```

## Project Structure

```
FlashCards/
├── src/
│   ├── components/     # Reusable React components
│   ├── data/          # Static flashcard data
│   ├── pages/         # Page components
│   ├── App.tsx        # Main app component with routing
│   ├── main.tsx       # Entry point
│   └── index.css      # Global styles
├── e2e/               # End-to-end tests
│   ├── home-page.spec.ts
│   ├── category-selection.spec.ts
│   ├── study-mode.spec.ts
│   ├── stats-page.spec.ts
│   └── README.md
├── docs/              # Documentation
│   ├── specification.md
│   └── TODO.md
├── playwright.config.ts
└── package.json
```

## Development Status

- ✅ Phase 1: Project Setup and Static Pages (Complete)
- 🟡 Phase 2: Flashcard Study Mode (In Progress)
- ⏳ Phase 3: Redo Mode
- ⏳ Phase 4: Quiz Mode
- ⏳ Phase 5: Statistics Tracking

## License

This project is for educational purposes.

