# QA case studies

Three bugs from [Zhinlish](https://bloomenglish.vercel.app), from the first report to the check after the fix. I test the app and decide what gets fixed. AI tools help me write the code and the tests: see [how I work with AI](../ai-workflow.md).

| Bug | Problem | Before | After | Status |
|---|---|---|---|---|
| [BUG-08](#1-a-lost-essay-bug-08) | Essay lost after a reload | Lost in 3 of 3 tries | Text is kept, even with a reload right after typing | Closed after developer retest |
| [BUG-09](#2-a-gift-for-an-empty-exercise-bug-09) | Empty exercise accepted | 0/5, all answers shown, gift possible | Submit button stays off until all answers are filled in | Closed after developer retest |
| [BUG-27](#3-a-new-account-with-old-progress-bug-27) | New account got the progress of another account | 35 words of another user | 0 words | Fixed, waiting for QA |

## 1. A lost essay (BUG-08)

**Severity:** High. A learner could lose 40 minutes of writing.

**What happened:** I typed in a writing task, waited about 30 seconds and reloaded the page. The box was empty, although the page says that drafts save themselves.

![Left: before the reload. Right: after the reload](../bug-reports/images/BUG-08-draft-lost.jpg)

**Cause:** the draft was saved only when the user left with the back button inside the app. A reload or a closed tab skipped that step.

**Fix:** the draft no longer depends on the back button.

**Check:** [TC-50](../tests/features.spec.js) reloads the page right after typing, which is the hardest moment for a draft. It passes on the live site and now runs with every test run.

**What I learned:** test every way out of a page, not only the button that the app offers.

## 2. A gift for an empty exercise (BUG-09)

**Severity:** Medium. **Priority:** High, because it makes progress and rewards meaningless.

**What happened:** I opened a listening exercise and submitted it without typing anything. The app showed all the answers, counted the exercise as done and could give a gift.

![Empty exercise with all answers and a gift](../bug-reports/images/BUG-09-empty-submit.jpg)

**Cause:** the reading exercise already blocked an empty submit, but the listening exercise did not have the same rule.

**Fix:** listening now follows the same rule as reading.

**Check:** [TC-45](../tests/features.spec.js) confirms that the button stays off until all answers are filled in.

**What I learned:** when two features look alike, compare their rules. A difference is often a bug.

## 3. A new account with old progress (BUG-27)

**Severity:** High. Data of one user was saved in the account of another user.

**What happened:** user A had learned 35 words. When the session of A expired, or A was still logged in, a new user B who registered in the same browser started with those 35 words. If B already had progress, both were mixed: 3 words became 38. It did not happen after a normal log out.

![New user B already has 35 words](../bug-reports/images/BUG-27-progress-of-another-account.jpg)

**Cause:** the progress saved in the browser had no owner. The app took it for guest progress and sent it to the new account.

**Fix:** the owner is now saved next to the progress. At login, the app keeps the progress only if it belongs to the same account or to guest mode. Other open tabs reload when the account changes.

**Check:** [TC-88 and TC-89](../tests/account.spec.js) failed on the old version and pass on the live site. All 5 ways to repeat the bug were also checked on a local copy with a real server, together with the case that must still work: guest progress moves to a new account.

**Still open:** TC-88 and TC-89 use a mocked API, so a check with two real accounts on the live site is not recorded here yet. The bug stays open for QA until then. Accounts that received wrong data before the fix are not cleaned automatically.

**What I learned:** test what happens between two users, not only what happens to one. A fix also needs a test for the behavior that must not change.
