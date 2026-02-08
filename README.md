# Playwright Test Project

Automated end-to-end testing project using Playwright with TypeScript.

## Project Structure

```
├── pages/               # Page Object Model classes
│   ├── BasePage.ts     # Base page class with common methods
│   └── ExamplePage.ts  # Example page object
├── tests/               # Test files
│   └── example.spec.ts # Example test suite
├── playwright.config.ts # Playwright configuration
├── package.json        # Project dependencies
├── tsconfig.json       # TypeScript configuration
└── README.md           # This file
```

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
npm install
```

## Running Tests

Run all tests:
```bash
npm test
```

Run tests in headed mode (see browser):
```bash
npm run test:headed
```

Run tests with debug mode:
```bash
npm run test:debug
```

Run tests with UI mode:
```bash
npm run test:ui
```

View test report:
```bash
npm run test:report
```

## Configuration

The `playwright.config.ts` file contains the main configuration:
- Test directory: `./tests`
- Browsers: Chromium, Firefox, WebKit
- Base URL: `https://example.com` (update as needed)
- Reporter: HTML

## Page Object Model

This project follows the Page Object Model pattern for better test maintenance:

1. **BasePage.ts**: Contains common page actions
2. **ExamplePage.ts**: Demonstrates how to create page objects with locators and methods

## Writing Tests

1. Create new test files in the `tests/` directory with `.spec.ts` extension
2. Create corresponding page objects in the `pages/` directory
3. Import page objects in your tests
4. Use descriptive test names and organize with `test.describe()`

## CI/CD Integration

Update `.github/workflows/` for automated test execution in your CI/CD pipeline.

## Resources

- [Playwright Documentation](https://playwright.dev)
- [TypeScript Documentation](https://www.typescriptlang.org)
