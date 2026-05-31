# Playwright Project Setup

This is a Playwright test automation project configured for end-to-end testing.

## Project Structure

- `tests/specs/` - Test specifications
- `playwright.config.ts` - Playwright configuration
- `package.json` - Project dependencies and scripts
- `tsconfig.json` - TypeScript configuration

## Available Commands

- `npm install` - Install dependencies
- `npm test` - Run all tests
- `npm run test:debug` - Run tests in debug mode
- `npm run test:ui` - Run tests with UI mode
- `npm run test:headed` - Run tests with visible browser
- `npm run test:report` - View last test report

## Configuration

The project is configured to test against multiple browsers:
- Chromium
- Firefox
- WebKit

## Getting Started

1. Install dependencies: `npm install`
2. Review and update `playwright.config.ts` as needed
3. Create your test files in `tests/specs/`
4. Run tests with `npm test`

## CI/CD

The project is configured for CI/CD environments. Tests will:
- Run serially in CI (1 worker)
- Retry tests up to 2 times on failure
- Generate HTML reports

## Learn More

- [Playwright Documentation](https://playwright.dev)
- [Playwright Best Practices](https://playwright.dev/docs/best-practices)
