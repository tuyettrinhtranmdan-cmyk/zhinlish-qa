# Test report

**App:** [Zhinlish](https://bloomenglish.vercel.app) (English learning web app)
**Date:** 25 Dec 2026 (the first round was on 24 Dec 2026)
**Environment:** live site, Chromium-based browser set to English, signed out and guest mode, at 500 px and 1366 px wide. Three settings screens were checked on an iPhone with an account.

## Summary

157 test cases: **98 passed, 36 failed, 23 not run by hand**.

All main pages open, all menu links work, and a guest can learn, practise, review and find the progress again. There are 22 open bugs: 1 high, 8 medium and 13 low.

**Fix BUG-08 first:** a learner can lose a whole essay when the page loads again, although the app says that drafts save themselves.

| Area | Total | Passed | Failed | Not run |
|---|---|---|---|---|
| Login | 10 | 3 | 0 | 7 |
| Register | 7 | 1 | 0 | 6 |
| Guest | 10 | 9 | 1 | 0 |
| Access | 3 | 1 | 2 | 0 |
| General | 5 | 0 | 3 | 2 |
| API | 2 | 2 | 0 | 0 |
| Vocabulary | 6 | 6 | 0 | 0 |
| Practice | 12 | 8 | 2 | 2 |
| Notebook | 7 | 4 | 3 | 0 |
| AI Studio | 3 | 2 | 1 | 0 |
| Garden | 4 | 4 | 0 | 0 |
| Settings | 2 | 2 | 0 | 0 |
| Tests | 4 | 2 | 2 | 0 |
| Navigation | 5 | 5 | 0 | 0 |
| Account | 6 | 0 | 0 | 6 |
| UI cases | 71 | 49 | 22 | 0 |
| **Total** | **157** | **98** | **36** | **23** |

One bug can fail several cases. For example, BUG-14 is seen on four screens.

## Automation

| Group | Tests |
|---|---|
| Regular checks | 43 |
| Known bugs, still open (`@known-bug`) | 7 |
| Skipped without a test account | 1 |

This is how the suite is built, not a result. Results are on the page of each run under **Actions**, with flaky tests and known bugs in their own rows and the full HTML report as a download.

## Bugs

| ID | Severity | Status | Bug |
|---|---|---|---|
| [BUG-08](../bug-reports/README.md#bug-08) | High | Open | Writing draft is lost after a reload |
| [BUG-02](../bug-reports/README.md#bug-02) | Medium | Open | Unknown address opens the login page or an English 404 page |
| [BUG-06](../bug-reports/README.md#bug-06) | Medium | Open | Target band is changed without telling the user |
| [BUG-07](../bug-reports/README.md#bug-07) | Medium | Open | Screen readers cannot tell which band is selected |
| [BUG-09](../bug-reports/README.md#bug-09) | Medium | Open | Listening exercise can be submitted with no answers |
| [BUG-10](../bug-reports/README.md#bug-10) | Medium | Open | Time boxes overlap in settings on iPhone |
| [BUG-11](../bug-reports/README.md#bug-11) | Medium | Open | Notebook cannot find its own example "cái muôi" |
| [BUG-12](../bug-reports/README.md#bug-12) | Medium | Open | The same word can be saved twice in the notebook |
| [BUG-22](../bug-reports/README.md#bug-22) | Medium | Open | Mock test shows answered questions as the score of a part |
| [BUG-03](../bug-reports/README.md#bug-03) | Low | Open | Requested page is lost when login is needed |
| [BUG-04](../bug-reports/README.md#bug-04) | Low | Open | Login and register have the same page title |
| [BUG-05](../bug-reports/README.md#bug-05) | Low | Open | Browser validation messages are in English |
| [BUG-13](../bug-reports/README.md#bug-13) | Low | Open | AI answers show raw asterisks |
| [BUG-14](../bug-reports/README.md#bug-14) | Low | Open | Icons touch the edge of the card on the test pages |
| [BUG-15](../bug-reports/README.md#bug-15) | Low | Open | Theme buttons are under the wrong label in settings |
| [BUG-16](../bug-reports/README.md#bug-16) | Low | Open | Hint text is cut off in small boxes |
| [BUG-17](../bug-reports/README.md#bug-17) | Low | Open | Search word stays when the notebook tab changes |
| [BUG-18](../bug-reports/README.md#bug-18) | Low | Open | Writing tasks have the same names |
| [BUG-19](../bug-reports/README.md#bug-19) | Low | Open | Wrong task type on a writing question |
| [BUG-20](../bug-reports/README.md#bug-20) | Low | Open | Internal notes are visible to learners |
| [BUG-21](../bug-reports/README.md#bug-21) | Low | Open | Listening answers have no capital letters |
| [BUG-23](../bug-reports/README.md#bug-23) | Low | Open | Submit button in mock writing is off without a reason |
| [BUG-01](../bug-reports/README.md#bug-01) | Medium | Closed | "abc@gmail" gives a half-English technical error on register |

## Not covered

- Features that need an account: sync, password change, reminders, log out and delete (TC-77 to TC-82), and the username rules (TC-12 to TC-15)
- Hearing the sound and recording the voice (TC-75, TC-76), which could not be checked in the test browser
- Answering all 80 questions of the mock test (TC-69 used 23 of them)
- Firefox, Android and most screens on an iPhone
- The admin tools, load testing and security testing

Of the 23 cases not run by hand, 11 are automated. TC-10 needs a test account.
