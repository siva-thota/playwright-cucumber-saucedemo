# Playwright Cucumber Saucedemo Automation Framework

This project is an end-to-end test automation framework using Playwright, Cucumber (BDD), and the Page Object Model (POM) pattern for the [saucedemo.com](https://www.saucedemo.com/) web application.

## Features
- Playwright for browser automation
- Cucumber for BDD-style feature files
- TypeScript for type safety
- Page Object Model for maintainable and reusable code

## Project Structure
```
├── src/
│   ├── features/         # Cucumber feature files
│   ├── hooks/            # Cucumber hooks (e.g., browser setup)
│   ├── pages/            # Page Object Model classes
│   ├── steps/            # Step definitions
│   └── fixtures/         # Test data fixtures
├── package.json          # Project dependencies and scripts
├── tsconfig.json         # TypeScript configuration
├── cucumber.json         # Cucumber configuration
```

## Getting Started

### Prerequisites
- Node.js (v16 or above recommended)
- npm

### Install Dependencies
```
npm install
```

### Run Tests
```
npm run test
```

## Writing Tests
- Add feature files in `src/features/`
- Implement step definitions in `src/steps/`
- Add or update page objects in `src/pages/`

## Example
A login scenario is implemented using the Page Object Model. See `src/features/Login.feature` and `src/steps/Login.steps.ts`.

## Extending the Framework
- Add new page objects for additional pages in `src/pages/`
- Add new step definitions as needed
- Follow the POM pattern for maintainability

## Test Reporting

After running your tests, a JSON report is generated at `reports/cucumber-report.json`.

To generate and view an HTML report:

1. Run the following command:
   ```
   npm run report
   ```
2. Open `reports/cucumber-report.html` in your browser to view the test results.

The HTML report provides a user-friendly summary of all test scenarios and steps.

## Test Data Fixtures

Test data can be managed using fixture files, such as JSON files, located in the `src/fixtures/` directory. For example, you can store user credentials or product information in `src/fixtures/testdata.json` and load them in your step definitions or page objects as needed.

This approach helps keep your test data organized and separate from your test logic, making it easier to maintain and update.

## License
MIT
