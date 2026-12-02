# SportSphere — Automated Tests

Playwright end-to-end tests for the SportSphere clickable prototype. Each test title starts with the manual test-case ID from [`docs/testing/Test_Plan_and_Test_Cases.md`](../docs/testing/Test_Plan_and_Test_Cases.md).

## Requirements
- Node.js 18 or newer
- Internet access to the prototype URL. The prototype must be shared as "anyone with the link can view" (see BUG-12).

## Run

```bash
cd tests
npm install
npx playwright install        # downloads Chrome, Firefox and the mobile emulation
npm test                      # runs every test on desktop Chrome and a phone viewport
FIREFOX=1 npm test            # also runs them in Firefox
npm run report                # opens the HTML report
```

To test a different deployment:

```bash
SPORTSPHERE_URL=https://your-preview-url.vercel.app npm test
```

## Continuous integration
`.github/workflows/e2e-tests.yml` runs this suite on GitHub Actions on every push to `tests/`, on pull requests, daily, and on demand (Actions tab → *E2E tests* → *Run workflow*). Each run uploads the HTML report and failure screenshots as the `playwright-report` artifact, which is the test evidence.

## What is covered

| Group | Test cases automated |
|---|---|
| T-00 Landing | TC-00-01 to TC-00-04 |
| T-01 Sign up / Log in | TC-01-02, TC-01-03, TC-01-08, TC-01-09 |
| T-04 Discover / Shortlist | TC-04-03, TC-04-06, TC-04-07 |
| T-05 Opportunities | TC-05-01, TC-05-03, TC-05-04, TC-05-05 |
| T-09 Messaging | TC-09-03, TC-09-04 |
| T-10 Admin | TC-10-02 |
| T-11 Visibility | TC-11-02 |
| T-12 Responsive | TC-12-01 |

The other cases (usability, accessibility, visual layout) stay manual.

## Notes
- **First run:** the locators were written from the screen labels in the Prototype Documentation and have not yet been run against the live site. If a test fails because a label is worded differently, update the locator, then re-run. Log a bug only if the *behaviour* is wrong.
- Record each run's results in the Test Plan (§8 and §11). Save the HTML report or failure screenshots in `docs/testing/evidence/`.
