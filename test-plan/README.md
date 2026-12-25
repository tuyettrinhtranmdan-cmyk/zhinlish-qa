# Test plan

| | |
|---|---|
| **App** | [Zhinlish](https://bloomenglish.vercel.app), an English learning web app (Next.js front end, FastAPI server) |
| **Version** | Live site on 25 Dec 2026 |
| **Goal** | Find problems that make learners lose work, get wrong results or get stuck |

## Scope

**In scope**

- Login, register, guest mode and access to private pages
- Vocabulary, review, listening, reading, writing, speaking, grammar and mock tests
- Notebook, AI Studio, garden and settings
- Layout on phone and computer, dark mode, and basic accessibility
- API access without a token

**Out of scope**

- Load testing and security testing
- Admin tools
- Correctness of all learning content; only the exercises used in a test are checked

## Approach

| Level | How | Where |
|---|---|---|
| Functional | 93 cases: normal use, wrong input, limits | [Test cases](../test-cases/README.md#functional-cases) |
| UI | 71 cases, one for each screen, with a screenshot | [UI cases](../test-cases/README.md#ui-cases) |
| Automation | 65 Playwright tests for login, access, accounts, guest mode, menus and main features | [Tests](../tests) |

Techniques: boundary values (username and password length), error guessing (reload, empty answers, same word twice), and checks of each open bug after a change.

A case is automated when it is important, stable and often repeated. Layout and wording are checked by hand.

## Priorities

Risk decides the order of testing.

| Risk | Example | Priority |
|---|---|---|
| Learner loses work or progress | Draft, saved progress, sync | High |
| Data of one account reaches another | Two accounts in one browser, log out, expired session | High |
| Wrong result or score | Exercise scores, mock test | High |
| Nobody can enter, or a private page is open | Login, access without a token | High |
| Confusing but usable | Missing message, wrong label | Medium |
| Cosmetic | Spacing, small letters | Low |

## Environment and data

- Live site; there is no separate test server
- Chromium-based browser at 500 px and 1366 px; Safari on an iPhone for some settings screens
- Guest data that stays in the test browser
- Mocked answers for login, register and sync, so tests create no accounts
- Real API calls without a token, which only read data
- One optional real login (TC-10) with a separate test account, stored in GitHub secrets
- The same test account for manual cases that need one

## Start and exit criteria

**Start:** the site opens and `/health` returns 200.

**Exit:**

- All high-priority cases have been run
- No high-severity bug is open
- Every failed case has a bug report
- Regular automated tests pass with no flaky ones; `@known-bug` tests still show their bug and nothing else

**Status on 25 Dec 2026, after the retest: not met yet.** No high-severity bug is open and all automated tests pass, but five fixed bugs wait for the QA retest, and some high-priority cases still need a test account or a phone with sound. See the [test report](../test-report/README.md).

## Bug severity

| Severity | Meaning |
|---|---|
| High | Work is lost, or a main feature cannot be used |
| Medium | A feature gives a wrong or confusing result, but there is a way around it |
| Low | Small problem with text, layout or comfort |

A bug is closed only after a retest on the live site.

## Risks of this plan

| Risk | What we do |
|---|---|
| Free server can take a minute to wake up | Long test timeout; one retry in GitHub Actions |
| Tests run on the live site | Guest data, mocked forms and read-only API calls; the one real login uses a test account |
| A test passes only after a retry | It is counted as flaky, not as passed, and checked before the result is accepted |
| The developer is also the tester | Written steps and screenshots, so another person can repeat each case |
