# Zhinlish – QA portfolio

[![Playwright tests](../../actions/workflows/playwright.yml/badge.svg)](../../actions/workflows/playwright.yml)

Manual and automated testing of [Zhinlish](https://bloomenglish.vercel.app), an English learning web app I built and test myself.

| | |
|---|---|
| **Live demo** | https://bloomenglish.vercel.app (click "Dùng thử ngay" to try it without an account) |
| **Case studies** | [Three bugs from report to retest](case-studies/README.md) |
| **Work with AI** | [Roles, steps and rules](ai-workflow.md) |
| **Test plan** | [Scope, approach, risks and exit criteria](test-plan/README.md) |
| **Test cases** | [164 cases, 71 with screenshots](test-cases/README.md) ([Excel](test-cases/Zhinlish_Test_Cases.xlsx)) |
| **Automation** | [89 Playwright tests](tests) in Chromium, run by GitHub Actions on every push |
| **Bug reports** | [29 bugs](bug-reports/README.md) |
| **Test results** | [Test report](test-report/README.md); latest HTML report in the [playwright-report branch](../../tree/playwright-report) |

The demo runs on a free server, so the first page can take about a minute.

## Automation at a glance

| Group | Tests |
|---|---|
| Regular checks | 82 |
| Real login, needs a test account | 7 |
| **Total** | **89** |

**Latest result on the live site, 26 Dec 2026:** 89 passed, 0 failed, 0 skipped ([run](https://github.com/tuyettrinhtranmdan-cmyk/zhinlish-qa/actions/runs/51908706820)).

65 of the 89 tests cover **53 of 93 functional test cases (57%)**, and 27 of 46 high-priority ones (59%). The 71 UI cases are checked by hand. This is coverage of test cases, not of code. The other 24 tests (TC-95 to TC-111) came with later changes and are not in the test case list yet.

<details><summary>Automated cases by area</summary>

| Area | Automated | All functional cases |
|---|---|---|
| Login | 10 | 10 |
| Register | 4 | 8 |
| Guest | 10 | 10 |
| Access | 3 | 3 |
| General | 5 | 5 |
| API | 2 | 2 |
| Vocabulary | 0 | 6 |
| Practice | 4 | 12 |
| Notebook | 5 | 8 |
| AI Studio | 0 | 3 |
| Garden | 0 | 4 |
| Settings | 1 | 3 |
| Tests | 2 | 4 |
| Navigation | 3 | 5 |
| Account | 4 | 10 |

</details>

## Run the tests

```bash
npm ci
npx playwright install chromium
npm test
npm run report
```

To open the latest report from GitHub, download the [playwright-report branch](../../archive/refs/heads/playwright-report.zip) and open `index.html`.

To include the 7 tests with a real login, set `TEST_USERNAME` and `TEST_PASSWORD` first.

## How the tests work

- Login and register tests use mocked server answers, so they never create accounts on the live site.
- Guest mode tests use the live site. Guest data stays in the test browser.
- API tests call the real server, without a password or a token.
- A test for a bug that is still open uses `knownBug()` and the tag `@known-bug`. It checks for the exact wrong behavior in the bug report, and turns red when the bug is fixed. Eight tests worked this way in the first round. After the fixes they became normal checks, so there are none now.
- The [summary reporter](reporters/summary.js) counts passed, flaky and known-bug tests in separate rows.
- There are no fixed waits. Tests wait for a result on the page, or until the app stops writing to the browser storage.

AI tools (Claude, ChatGPT) helped build the app and draft these tests and documents. See [how I work with AI](ai-workflow.md).
