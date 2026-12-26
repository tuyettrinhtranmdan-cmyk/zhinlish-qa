# How I work with AI

I build and test Zhinlish with two AI tools. Since 25 Dec 2026, each one has its own role, so the tool that writes the code does not approve its own work.

| Role | Who | Does | Does not |
|---|---|---|---|
| Product owner | Me | Sets requirements and priorities, approves changes and releases | |
| Developer | Claude Code | Finds causes, writes code and tests, reports what was and was not tested | Change the scope or mark a bug as verified |
| QA reviewer | ChatGPT | Reviews each change and reports bugs from the QA side | Write the fix |

## From bug to release

1. A bug gets an ID, steps, expected and actual results, and a severity. The ID never changes.
2. Claude Code finds the cause and suggests a fix. I approve it before the work starts.
3. The fix comes with a Playwright test where possible.
4. I approve the deploy.
5. Claude Code writes a handover report: cause, fix, affected areas, test results, known issues and what to retest.
6. I pass the report to ChatGPT for the QA review.
7. A bug stays "Fixed, waiting for QA" until the retest. Then it is closed.

The first 22 closed bugs are older than this process. They were closed after the developer's retest on the live site, without a separate QA review.

## Rules

- Nobody claims a test, build or deploy that did not happen.
- "Not tested" is written down, not hidden.
- Automated tests run on the live site with GitHub Actions.

## An example of why this helps

BUG-27, BUG-28 and BUG-29 were first marked as closed after the developer's own tests, before the QA retest. That broke the process, so their status went back to "Fixed, waiting for QA".

See the [case studies](case-studies/README.md) for three bugs from start to end.
