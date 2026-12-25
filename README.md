# Zhinlish – QA portfolio

[![Playwright tests](../../actions/workflows/playwright.yml/badge.svg)](../../actions/workflows/playwright.yml)

Manual and automated testing of [Zhinlish](https://bloomenglish.vercel.app), an English learning web app I built and test myself.

| | |
|---|---|
| **Live demo** | https://bloomenglish.vercel.app (click "Dùng thử ngay" to try it without an account) |
| **Test plan** | [Scope, approach, risks and exit criteria](test-plan/README.md) |
| **Test cases** | [158 cases, 71 with screenshots](test-cases/README.md) ([Excel](test-cases/Zhinlish_Test_Cases.xlsx)) |
| **Automation** | [52 Playwright tests](tests) in Chromium, run by GitHub Actions on every push |
| **Bug reports** | [24 bugs](bug-reports/README.md) |
| **Test results** | [Test report](test-report/README.md); latest HTML report in the [playwright-report branch](../../tree/playwright-report) |

The demo runs on a free server, so the first page can take about a minute.

## Automation at a glance

| Group | Tests |
|---|---|
| Regular checks | 43 |
| Known bugs, still open (`@known-bug`) | 8 |
| Real login, needs a test account | 1 |
| **Total** | **52** |

The 52 tests cover **41 of 87 functional test cases (47%)**, and 23 of 42 high-priority ones (55%). The 71 UI cases are checked by hand. This is coverage of test cases, not of code.

<details><summary>Automated cases by area</summary>

| Area | Automated | All functional cases |
|---|---|---|
| Login | 10 | 10 |
| Register | 3 | 7 |
| Guest | 10 | 10 |
| Access | 2 | 3 |
| General | 3 | 5 |
| API | 2 | 2 |
| Vocabulary | 0 | 6 |
| Practice | 4 | 12 |
| Notebook | 4 | 8 |
| AI Studio | 0 | 3 |
| Garden | 0 | 4 |
| Settings | 0 | 2 |
| Tests | 0 | 4 |
| Navigation | 3 | 5 |
| Account | 0 | 6 |

</details>

## Run the tests

```bash
npm ci
npx playwright install chromium
npm test
npm run report
```

To open the latest report from GitHub, download the [playwright-report branch](../../archive/refs/heads/playwright-report.zip) and open `index.html`.

To include the real login test, set `TEST_USERNAME` and `TEST_PASSWORD` first.

## How the tests work

- Login and register tests use mocked server answers, so they never create accounts on the live site.
- Guest mode tests use the live site. Guest data stays in the test browser.
- API tests call the real server, without a password or a token.
- Tests for open bugs (BUG-02, 04, 06, 08, 09, 11 and 12) have the tag `@known-bug`. Each one checks for the exact wrong behavior in the bug report. It turns red when the bug is fixed, and also when something else goes wrong. Run only these with `npm run test:known-bugs`.
- The [summary reporter](reporters/summary.js) counts passed, flaky and known-bug tests in separate rows.
- There are no fixed waits. Tests wait for a result on the page, or until the app stops writing to the browser storage.

AI tools (Claude, ChatGPT) helped build the app and draft these tests.
