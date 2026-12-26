# Test report

**App:** [Zhinlish](https://bloomenglish.vercel.app) (English learning web app)
**Date:** 25 Dec 2026, second round
**Environment:** live site, Chromium-based browser set to English, app in Vietnamese, signed out and guest mode, at 500 px and 1366 px wide

## Summary

164 test cases: **148 passed, 0 failed, 16 not run**.

| Round | Passed | Failed | Not run |
|---|---|---|---|
| 1, before the fixes | 108 | 37 | 13 |
| 2, after the fixes | 142 | 0 | 16 |
| 3, with 6 new cases | 148 | 0 | 16 |

The first round found 24 bugs. 22 are now closed after a retest on the live site, including the two high ones: the crash when a new user saves a first word (BUG-24) and the lost essay after a reload (BUG-08). Two more, BUG-10 and BUG-16, are fixed but still need a check on an iPhone, so their 3 cases count as not run.

Round 3 started from a report on the live site: a new account showed the 35 words of another account. This was a high-severity bug (BUG-27). Two related bugs, BUG-28 and BUG-29, were found while checking it. QA also reported BUG-25 (keyboard focus) and BUG-26 (password confirmation). All five are fixed on the live site and wait for the QA retest. The 6 new tests failed on the old version and pass now. The account tests use a mocked API, so a check with two real accounts on the live site is still to do.

Round 2 repeated every failed case and all automated tests. Manual cases that passed in round 1 were not repeated, except for settings: the page got a new layout after round 2, so UI-55, UI-59, UI-60, TC-66 and TC-67 were run again on it, together with all automated tests.

| Area | Total | Passed | Failed | Not run |
|---|---|---|---|---|
| Login | 10 | 9 | 0 | 1 |
| Register | 8 | 4 | 0 | 4 |
| Guest | 10 | 10 | 0 | 0 |
| Access | 3 | 3 | 0 | 0 |
| General | 5 | 5 | 0 | 0 |
| API | 2 | 2 | 0 | 0 |
| Vocabulary | 6 | 6 | 0 | 0 |
| Practice | 12 | 10 | 0 | 2 |
| Notebook | 8 | 8 | 0 | 0 |
| AI Studio | 3 | 3 | 0 | 0 |
| Garden | 4 | 4 | 0 | 0 |
| Settings | 3 | 3 | 0 | 0 |
| Tests | 4 | 4 | 0 | 0 |
| Navigation | 5 | 5 | 0 | 0 |
| Account | 10 | 4 | 0 | 6 |
| UI cases | 71 | 68 | 0 | 3 |
| **Total** | **164** | **148** | **0** | **16** |

## Automation

**Latest result on the live site, 26 Dec 2026:** 89 passed, 0 flaky, 0 failed, 0 skipped ([run](https://github.com/tuyettrinhtranmdan-cmyk/zhinlish-qa/actions/runs/51908706820)). The 24 newer tests (TC-95 to TC-111) are not in the table above.

**Result of round 3, 25 Dec 2026:** 64 passed, 0 flaky, 0 failed, 1 skipped (TC-10 needs a test account).

![HTML report of the run](playwright-report.png)

[Run on GitHub Actions](https://github.com/tuyettrinhtranmdan-cmyk/zhinlish-qa/actions/runs/51766703641) · [HTML report](../../../tree/playwright-report)

In round 1, eight tests watched open bugs with the `@known-bug` tag. After the fixes they became normal checks, and 7 new tests were added for the other fixed bugs. The first run of round 1 failed at TC-57 and showed a real crash, which became BUG-24. Round 3 added 4 tests for two accounts in one browser, 1 for keyboard focus and 1 for the password confirmation.

## Bugs

| ID | Severity | Status | Bug |
|---|---|---|---|
| [BUG-27](../bug-reports/README.md#bug-27) | High | Fixed, waiting for QA | New account gets the learning progress of another account |
| [BUG-10](../bug-reports/README.md#bug-10) | Medium | Fixed, needs an iPhone | Time boxes overlap in settings on iPhone |
| [BUG-25](../bug-reports/README.md#bug-25) | Medium | Fixed, waiting for QA | Keyboard focus leaves an open pop-up |
| [BUG-26](../bug-reports/README.md#bug-26) | Medium | Fixed, waiting for QA | Register form has no password confirmation |
| [BUG-28](../bug-reports/README.md#bug-28) | Medium | Fixed, waiting for QA | AI chat stays in the browser after log out |
| [BUG-29](../bug-reports/README.md#bug-29) | Medium | Fixed, waiting for QA | First login in English resets the learning goals |
| [BUG-16](../bug-reports/README.md#bug-16) | Low | Fixed, needs an iPhone | Hint text is cut off in small boxes |
| [BUG-08](../bug-reports/README.md#bug-08) | High | Closed | Writing draft is lost after a reload |
| [BUG-24](../bug-reports/README.md#bug-24) | High | Closed | App crashes when a new user adds their own first word |
| [BUG-01](../bug-reports/README.md#bug-01) | Medium | Closed | "abc@gmail" gives a half-English technical error on register |
| [BUG-02](../bug-reports/README.md#bug-02) | Medium | Closed | Unknown address opens the login page or an English 404 page |
| [BUG-06](../bug-reports/README.md#bug-06) | Medium | Closed | Target band is changed without telling the user |
| [BUG-07](../bug-reports/README.md#bug-07) | Medium | Closed | Screen readers cannot tell which band is selected |
| [BUG-09](../bug-reports/README.md#bug-09) | Medium | Closed | Listening exercise can be submitted with no answers |
| [BUG-11](../bug-reports/README.md#bug-11) | Medium | Closed | Notebook cannot find its own example "cái muôi" |
| [BUG-12](../bug-reports/README.md#bug-12) | Medium | Closed | The same word can be saved twice in the notebook |
| [BUG-22](../bug-reports/README.md#bug-22) | Medium | Closed | Mock test shows answered questions as the score of a part |
| [BUG-03](../bug-reports/README.md#bug-03) | Low | Closed | Requested page is lost when login is needed |
| [BUG-04](../bug-reports/README.md#bug-04) | Low | Closed | Login and register have the same page title |
| [BUG-05](../bug-reports/README.md#bug-05) | Low | Closed | Browser validation messages are in English |
| [BUG-13](../bug-reports/README.md#bug-13) | Low | Closed | AI answers show raw asterisks |
| [BUG-14](../bug-reports/README.md#bug-14) | Low | Closed | Icons touch the edge of the card on the test pages |
| [BUG-15](../bug-reports/README.md#bug-15) | Low | Closed | Theme buttons are under the wrong label in settings |
| [BUG-17](../bug-reports/README.md#bug-17) | Low | Closed | Search word stays when the notebook tab changes |
| [BUG-18](../bug-reports/README.md#bug-18) | Low | Closed | Writing tasks have the same names |
| [BUG-19](../bug-reports/README.md#bug-19) | Low | Closed | Wrong task type on a writing question |
| [BUG-20](../bug-reports/README.md#bug-20) | Low | Closed | Internal notes are visible to learners |
| [BUG-21](../bug-reports/README.md#bug-21) | Low | Closed | Listening answers have no capital letters |
| [BUG-23](../bug-reports/README.md#bug-23) | Low | Closed | Submit button in mock writing is off without a reason |

## Not covered

- Features that need an account: sync, password change, reminders, log out and delete (TC-77 to TC-82), and the username rules (TC-12 to TC-15)
- Hearing the sound and recording the voice (TC-75, TC-76), which could not be checked in the test browser
- Three settings screens on an iPhone after the fixes (UI-56 to UI-58)
- The English and Korean versions, which were added together with the fixes
- Answering all 80 questions of the mock test (TC-69 used 23 of them)
- Firefox, Android and most screens on an iPhone
- The admin tools, load testing and security testing

TC-10 is automated and needs a test account. It passed in the run of 26 Dec 2026, after the table above was made. Ten cases (TC-03 to TC-07, TC-09, TC-16, TC-17, TC-33 and TC-34) were run only by Playwright.
