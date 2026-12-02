# Manual Peatale browser test

From the repository root, using Node.js 22 or newer:

```powershell
cd apps/quiz/e2e
npm ci
npx playwright install chromium
npm test
```

Playwright builds and serves the local app, opens a visible Chromium window, and slows down browser actions so you can watch. To pause and step through the run with the Playwright Inspector, use `npm run debug`.

The test imports a synthetic catalogue into an isolated browser context and starts a ten-question exam. It deliberately misses questions 2, 5, and 8 in the displayed order, checks for **7/10 (70%)**, opens all three mistakes in the review, and checks that Retry mistakes starts a three-question round. Answers are selected by text so shuffled options do not change the outcome.

To run against an already deployed copy, set the base URL before starting the test. Include the trailing slash for sites hosted under a path.

```powershell
$env:PEATALE_BASE_URL = 'https://peatale.at/'
npm test
```

This suite is run manually from this folder. It imports the quiz into browser-local state and does not publish questions to the shared catalogue.
