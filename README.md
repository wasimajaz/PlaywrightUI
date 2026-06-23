# Playwright POM + Fixtures (PW_MCP)

Overview
- This workspace demonstrates converting procedural Playwright tests into a Page Object Model (POM) with JSON-driven test data and shared fixtures.

Key files
- `tests/pages/*`: Page objects (Login, Product, Cart, Checkout).
- `tests/data/testData.json`: Test data (users, checkout info).
- `tests/fixtures/fixtures.ts`: Loads JSON and exposes `data` fixture.
- `tests/saucedemo-checkout-review.pom.spec.ts`: Example test using POM and fixture.

Best practices applied
- Use Page Objects to encapsulate page interactions.
- Keep test data separate in JSON and inject via fixtures.
- Avoid arbitrary sleep; prefer `waitForSelector` or Playwright's built-in waiting.
- Keep tests declarative and focused on assertions.
- Add `test` and `test:debug` npm scripts for convenience.

Run tests
Install dev dependencies and run tests:

```powershell
npm install
npx playwright install --with-deps
npm test
```
