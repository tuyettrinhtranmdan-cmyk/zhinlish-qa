# Bug reports

29 bugs: 0 open, 5 fixed and waiting for QA, 2 fixed and waiting for a retest on an iPhone, 22 closed. They were found on 24 and 25 Dec 2026 and fixed on 25 Dec 2026. The pictures show the app before the fixes; those of BUG-25 to BUG-29 come from a local copy of the old version. All tests used a Chromium-based browser set to English. BUG-10, BUG-15 and BUG-16 were also seen on an iPhone.

<a id="bug-01"></a>
## BUG-01: "abc@gmail" gives a half-English technical error on register

| Severity | Priority | Area | Test case | Status |
|---|---|---|---|---|
| Medium | High | Register | TC-11 | Closed on 25 Dec 2026 |

**Retest:** the register page now asks for a username and has no email box, so this error can no longer happen. The report below describes the old version.

**Steps**
1. Open https://bloomenglish.vercel.app/register
2. Enter `abc@gmail` as the email (".com" is missing) and a password of 8 or more characters
3. Click "Tạo tài khoản"

**Expected:** a short Vietnamese message asks the user to check the email.

**Actual:** the browser accepts the email, the server rejects it with 422, and the page shows the server's English text after a Vietnamese prefix:

> Dữ liệu chưa hợp lệ: value is not a valid email address: The part after the @-sign is not valid. It should have a period.

**Cause:** the browser's email check does not require a dot in the domain, but the server's check does. The page then prints the server's `detail[].msg` as it is.

**Evidence:** `POST /auth/register` with `{"email": "abc@gmail"}` returns 422 with the message above. The page text comes from the error-handling code in the app.

**Suggested fix:** check for a full domain in the form, and map server validation errors to Vietnamese messages.

<a id="bug-02"></a>
## BUG-02: Unknown address opens the login page or an English 404 page

| Severity | Priority | Area | Test case | Status |
|---|---|---|---|---|
| Medium | Medium | Access | TC-30, UI-61 to UI-63 | Closed |

**Steps**
1. Sign out and open https://bloomenglish.vercel.app/khong-ton-tai
2. Start guest mode and open the same address

**Expected:** a "page not found" message in Vietnamese, with a link home.

**Actual:**
- Signed out: the visitor is moved to `/login` and never learns that the link is wrong.
- Guest: the page shows "404 – This page could not be found." in English, on a white background that does not match the app.

- Dark mode: the page stays white, so the header title and the guest message cannot be read.

![Left: dark mode, unreadable header. Right: light mode](images/BUG-02-dark-mode.jpg)

**Suggested fix:** add a Vietnamese 404 page in the app's style, and skip the login redirect there.

**Retest, 25 Dec 2026:** TC-30 (Playwright) and UI-62 to UI-64 passed, in light and dark mode. The page is now in Vietnamese, English or Korean.

<a id="bug-03"></a>
## BUG-03: Requested page is lost when login is needed

| Severity | Priority | Area | Test case | Status |
|---|---|---|---|---|
| Low | Medium | Access | TC-29 | Closed |

**Steps**
1. Sign out
2. Open https://bloomenglish.vercel.app/lessons
3. Look at the address after the redirect

**Expected:** the login page keeps the requested address, for example `/login?next=/lessons`, and returns there after login.

**Actual:** the address is only `/login`. In the first round, the app code always opened the home page after login, so the user has to find the page again.

**Note:** the redirect was checked in the browser. The step after login was read from the app code on 24 Dec 2026 and still needs a check with a test account.

**Retest, 25 Dec 2026:** TC-29 (Playwright) passed: `/lessons` leads to `/login?next=%2Flessons`, and the page opens after starting guest mode. An outside address in the link is ignored. The same step with a real account still waits for a test account.

<a id="bug-04"></a>
## BUG-04: Login and register have the same page title

| Severity | Priority | Area | Test case | Status |
|---|---|---|---|---|
| Low | Low | General | TC-31 | Closed |

**Steps**
1. Open `/login`, then `/register`
2. Compare the browser tab titles

**Expected:** each page has its own title, such as "Đăng nhập · Zhinlish".

**Actual:** both are "Zhinlish · Học tiếng Anh cùng Zhin". Screen reader users and people with several tabs open cannot tell the pages apart (WCAG 2.4.2).

**Retest, 25 Dec 2026:** TC-31 (Playwright) passed: "Đăng nhập · Zhinlish" and "Tạo tài khoản · Zhinlish".

<a id="bug-05"></a>
## BUG-05: Browser validation messages are in English

| Severity | Priority | Area | Test case | Status |
|---|---|---|---|---|
| Low | Low | General | TC-32, UI-02 | Closed |

**Steps**
1. Use a browser set to English
2. Open `/login` and click "Đăng nhập" with both boxes empty

**Expected:** the message is in Vietnamese, like the rest of the app.

**Actual:** "Please fill out this field."

![English message on a Vietnamese page](images/BUG-05-english-popup.jpg)

**Suggested fix:** use the app's own Vietnamese messages instead of the browser's.

**Retest, 25 Dec 2026:** TC-32 (Playwright) and UI-02 passed: "Bạn chưa nhập tên đăng nhập."

<a id="bug-06"></a>
## BUG-06: Target band is changed without telling the user

| Severity | Priority | Area | Test case | Status |
|---|---|---|---|---|
| Medium | Medium | Guest mode, goal page | TC-20 | Closed |

**Steps**
1. Open `/login` and click "Dùng thử ngay"
2. Choose current band 6.0 and target band 5.5
3. Click "Bắt đầu học"
4. Open `/settings` and look at "Mục tiêu"

**Expected:** the app says that the target must be higher than the current band, or keeps 5.5.

**Actual:** the app accepts 5.5 without a message, then saves 6.5.

| Current band | Chosen target | Saved target |
|---|---|---|
| 4.5 | 6.0 | 6.0 (correct) |
| 6.0 | 5.5 | 6.5 |
| 7.0 | 5.5 | 7.5 |

In both wrong cases, the saved target is the current band plus 0.5. The settings page has no such rule: with current band 7.0, it accepts and keeps a target of 6.0.

![Left: 5.5 chosen. Right: 6.5 saved](images/BUG-06-chosen-5.5-saved-6.5.jpg)

**Suggested fix:** turn off targets that are not above the current band, and use the same rule on the settings page.

**Retest, 25 Dec 2026:** TC-20 (Playwright) passed. Targets that are not above the current band are off, and a message says when the target moves. Settings use the same rule.

<a id="bug-07"></a>
## BUG-07: Screen readers cannot tell which band is selected

| Severity | Priority | Area | Test case | Status |
|---|---|---|---|---|
| Medium | Low | Goal page, settings | TC-37 | Closed |

**Steps**
1. Start guest mode and stop at the goal page
2. Open the accessibility tree in the browser's developer tools
3. Compare the selected band button with the others

**Expected:** the selected button has a selected or pressed state.

**Actual:** all buttons look the same in the tree. Only the color shows the selection, so blind users cannot know what is chosen (WCAG 4.1.2).

**Suggested fix:** add `aria-pressed`, or use radio buttons.

**Retest, 25 Dec 2026:** TC-37 (Playwright) passed: the chosen band has `aria-pressed="true"`.

<a id="bug-08"></a>
## BUG-08: Writing draft is lost after a reload

| Severity | Priority | Area | Test case | Status |
|---|---|---|---|---|
| High | High | Writing | TC-50 | Closed |

**Steps**
1. Start guest mode and open `/writing/wp0`
2. Type a sentence and wait about 30 seconds
3. Reload the page

**Expected:** the text is still there. The empty box says "bản nháp tự lưu" (draft saves itself).

**Actual:** the box is empty and the count is 0/250. This happened in 3 of 3 tries. The timer also goes back to 40:00. The draft is saved only when the user leaves with the back button inside the app. On a phone, a closed tab or a page that loads again can delete 40 minutes of work.

![Left: before the reload. Right: after the reload](images/BUG-08-draft-lost.jpg)

**Suggested fix:** save the draft a moment after each change, and when the page is hidden.

**Retest, 25 Dec 2026:** TC-50 (Playwright) passed, with a reload right after typing.

<a id="bug-09"></a>
## BUG-09: Listening exercise can be submitted with no answers

| Severity | Priority | Area | Test case | Status |
|---|---|---|---|---|
| Medium | High | Listening | TC-45 | Closed |

**Steps**
1. Open `/listening/0`
2. Do not type anything
3. Click "Nộp bài"

**Expected:** the button is disabled, or the app asks the user to confirm. The reading exercise already keeps it disabled until all 5 questions are answered.

**Actual:** the result is 0/5, all answers are shown, the exercise counts as done, and the user can get a gift. In this test the gift was a fish treat.

![Empty exercise with all answers and a gift](images/BUG-09-empty-submit.jpg)

**Suggested fix:** use the same rule as the reading exercise.

**Retest, 25 Dec 2026:** TC-45 (Playwright) passed: the button stays off until all answers are filled in.

<a id="bug-10"></a>
## BUG-10: Time boxes overlap in settings on iPhone

| Severity | Priority | Area | Test case | Status |
|---|---|---|---|---|
| Medium | Medium | Settings, notifications | UI-56 | Fixed, needs a retest on an iPhone |

**Steps**
1. Log in on an iPhone
2. Open `/settings` and look at "Không làm phiền từ … đến"

**Expected:** the two time boxes stay inside the card, with space between them.

**Actual:** the boxes for 22:30 and 07:00 overlap, and the second one touches the edge of the card.

![Time boxes overlap on iPhone](images/BUG-10-time-boxes.jpg)

**Suggested fix:** allow the boxes to shrink (`min-width: 0`) and remove the default iOS style of time inputs. The cause still needs a check in the code.

**Retest, 25 Dec 2026:** the boxes no longer overlap in a desktop browser at 375 px, but the bug was seen on an iPhone, so it stays here until it is checked on one.

<a id="bug-11"></a>
## BUG-11: Notebook cannot find its own example "cái muôi"

| Severity | Priority | Area | Test case | Status |
|---|---|---|---|---|
| Medium | Medium | Notebook | TC-53 | Closed |

**Steps**
1. Open `/notebook`
2. Search for "cái muôi", the example in the search box

**Expected:** "ladle" is found.

**Actual:** the app says the word is missing. "cai muoi" also finds nothing, but "muoi" finds "ladle" (muôi, vá múc canh). The search looks for the whole phrase, so the word "cái" hides the result.

![No result for the example in the search box](images/BUG-11-example-not-found.jpg)

**Suggested fix:** search word by word, or ignore words such as "cái" and "con".

**Retest, 25 Dec 2026:** TC-53 (Playwright) passed.

<a id="bug-12"></a>
## BUG-12: The same word can be saved twice in the notebook

| Severity | Priority | Area | Test case | Status |
|---|---|---|---|---|
| Medium | Low | Notebook | TC-57 | Closed |

**Steps**
1. Open `/notebook` and search for "qtestword"
2. Type a meaning and save
3. Save the same word and meaning again

**Expected:** the second save is stopped, or the app gives a warning.

**Actual:** both saves succeed and the list shows two equal rows. The search also keeps saying "Chưa có" after the first save, so the user may think the word was not saved.

![The same word twice in the list](images/BUG-12-duplicate-words.jpg)

**Suggested fix:** check the user's own words before saving, and include them in the search.

**Retest, 25 Dec 2026:** TC-57 (Playwright) passed: a message is shown, one row stays in the list, and the search finds the user's own words.

<a id="bug-13"></a>
## BUG-13: AI answers show raw asterisks

| Severity | Priority | Area | Test case | Status |
|---|---|---|---|---|
| Low | Medium | AI Studio | TC-61 | Closed |

**Steps**
1. Open `/ai` and ask "Phân biệt affect và effect"
2. Read the examples in the answer

**Expected:** examples are in italics, with no symbols.

**Actual:** many examples start and end with `*`. It happens when bold text is inside italic text. Both answers in this round had the problem.

![Asterisks around the examples](images/BUG-13-raw-asterisks.jpg)

**Suggested fix:** use a full Markdown library to show the answers.

**Retest, 25 Dec 2026:** UI-45 and UI-46 passed with a new AI answer.

<a id="bug-14"></a>
## BUG-14: Icons touch the edge of the card on the test pages

| Severity | Priority | Area | Test case | Status |
|---|---|---|---|---|
| Low | Low | Tests | UI-15, UI-16, UI-17, UI-19 | Closed |

**Steps**
1. Open `/tests`, `/tests/mini/1` and `/tests/mock`
2. Compare the rows with the list on `/reading`

**Expected:** icons and arrows have the same space around them on every page.

**Actual:** on the test pages, icons and arrows are almost at the edge of the card. This happens on both phone and computer sizes.

![Icons and arrows at the edge of the card](images/BUG-14-no-padding.jpg)

**Suggested fix:** use the same side padding as the other lists.

**Retest, 25 Dec 2026:** UI-15 to UI-17 and UI-19 passed.

<a id="bug-15"></a>
## BUG-15: Theme buttons are under the wrong label in settings

| Severity | Priority | Area | Test case | Status |
|---|---|---|---|---|
| Low | Low | Settings | UI-55, UI-57 | Closed |

**Steps**
1. Open `/settings`
2. Look at the group "Giao diện & âm thanh"

**Expected:** the buttons "Sáng" and "Tối" have a label for the theme.

**Actual:** the label above them is "Tốc độ và giọng đọc tiếng Anh" (speed and voice), which belongs to the next group.

![Speed label above the theme buttons](images/BUG-15-wrong-label.jpg)

**Suggested fix:** add a label "Giao diện" and move the speed label below the theme buttons.

**Retest, 25 Dec 2026:** UI-55 passed: the theme and the voice have their own labels.

<a id="bug-16"></a>
## BUG-16: Hint text is cut off in small boxes

| Severity | Priority | Area | Test case | Status |
|---|---|---|---|---|
| Low | Medium | Settings, notebook | UI-41, UI-58 | Fixed, needs a retest on an iPhone |

**Steps**
1. Log in on an iPhone and open "Tài khoản" in `/settings`
2. Look at the box for the new password

**Expected:** the password rule can be read.

**Actual:** only "Mật khẩu mới (≥" is visible, so the user cannot see the minimum length. The search hint in the notebook is also cut at 500 px.

![Password rule is cut off](images/BUG-16-hint-cut-off.jpg)

**Suggested fix:** put the rule in a line under the box, and place the two boxes one above the other on phones.

**Retest, 25 Dec 2026:** UI-41 passed (search hint in the notebook). The password rule is now in a line under the box; this part still needs a check on an iPhone.

<a id="bug-17"></a>
## BUG-17: Search word stays when the notebook tab changes

| Severity | Priority | Area | Test case | Status |
|---|---|---|---|---|
| Low | Low | Notebook | TC-56 | Closed |

**Steps**
1. Open `/notebook` and search for a word that does not exist
2. Open the tab "Sổ của tôi", which has 1 saved word

**Expected:** the saved word is listed.

**Actual:** the old search word is still used, so the tab says "Không có từ nào khớp" and looks empty.

![The tab has 1 word but shows none](images/BUG-17-search-stays.jpg)

**Suggested fix:** clear the search when the tab changes.

**Retest, 25 Dec 2026:** TC-56 (Playwright) passed.

<a id="bug-18"></a>
## BUG-18: Writing tasks have the same names

| Severity | Priority | Area | Test case | Status |
|---|---|---|---|---|
| Low | Medium | Writing | UI-24 | Closed |

**Steps**
1. Open `/writing` and choose Task 2
2. Scroll through the list

**Expected:** each task has a name that tells it apart from the others.

**Actual:** many rows are the same. For example, four rows say "Education, 40 phút, 250 từ, Giáo dục". All 88 tasks are on one page, so it is hard to find a task again.

![Four equal "Environment" rows](images/BUG-18-same-names.jpg)

**Suggested fix:** show the first words of the question in each row, and load the list in parts, like the reading list.

**Retest, 25 Dec 2026:** UI-24 passed: each row starts with the question, and the list loads 10 tasks at a time.

<a id="bug-19"></a>
## BUG-19: Wrong task type on a writing question

| Severity | Priority | Area | Test case | Status |
|---|---|---|---|---|
| Low | Medium | Writing, content | UI-25 | Closed |

**Steps**
1. Open `/writing/wp0`
2. Compare the title with the question

**Expected:** the title says "Discussion", because the question asks to discuss both views.

**Actual:** the title is "Task 2 · Opinion". Learners may prepare the wrong essay structure.

!["Opinion" title on a "discuss both views" question](images/BUG-19-wrong-type.jpg)

**Suggested fix:** correct the label, and check the other "Opinion" tasks.

**Retest, 25 Dec 2026:** UI-25 passed. All tasks that ask to discuss both views now say "Discussion".

<a id="bug-20"></a>
## BUG-20: Internal notes are visible to learners

| Severity | Priority | Area | Test case | Status |
|---|---|---|---|---|
| Low | Low | Content | UI-32, UI-54 | Closed |

**Steps**
1. Open `/sources` and `/cloze`
2. Read the small text

**Expected:** text is in Vietnamese and written for learners.

**Actual:** `/sources` shows English work notes, such as "reconcile official 957 items with current 959". `/cloze` says "Nội dung bản nháp Batch01".

![Work notes on the sources page](images/BUG-20-internal-notes.jpg)

**Suggested fix:** rewrite these lines in simple Vietnamese.

**Retest, 25 Dec 2026:** UI-32 and UI-54 passed.

<a id="bug-21"></a>
## BUG-21: Listening answers have no capital letters

| Severity | Priority | Area | Test case | Status |
|---|---|---|---|---|
| Low | Low | Listening, content | UI-21 | Closed |

**Steps**
1. Submit `/listening/0`
2. Read the answers

**Expected:** "Clarke", "North" and "15 September".

**Actual:** "clarke", "north" and "15 september". Learners may copy the wrong form.

![Answers in small letters](images/BUG-09-empty-submit.jpg)

**Suggested fix:** store the answers with capital letters, and ignore upper and lower case only when checking.

**Retest, 25 Dec 2026:** UI-21 passed: "Clarke", "North" and "15 September".

<a id="bug-22"></a>
## BUG-22: Mock test shows answered questions as the score of a part

| Severity | Priority | Area | Test case | Status |
|---|---|---|---|---|
| Medium | Medium | Mock test | TC-85, UI-65 | Closed |

**Steps**
1. Open `/tests/mock` and start Listening
2. In part 1, give 9 right answers and 1 wrong answer
3. Submit and confirm

**Expected:** the "Part 1" button shows 9/10, the same as the total result.

**Actual:** the total is right (9/40), but the button says "Part 1 · 10/10". With 3 wrong answers, it says 3/10 while the total is 0/40. The button counts answered questions, so learners think they got a better score.

![Total is 9/40, but part 1 says 10/10](images/BUG-22-part-score.jpg)

**Suggested fix:** after submitting, show the number of right answers for each part.

**Retest, 25 Dec 2026:** TC-85 (Playwright) passed. UI-65 passed with 5 right answers: the result is 5/40 and the button says "Part 1 · 5/10".

<a id="bug-23"></a>
## BUG-23: Submit button in mock writing is off without a reason

| Severity | Priority | Area | Test case | Status |
|---|---|---|---|---|
| Low | Low | Mock test, writing | TC-86, UI-67 | Closed |

**Steps**
1. Open `/tests/mock` and start Writing
2. Write 18 words in Task 1 and 12 words in Task 2
3. Try to submit

**Expected:** the text is accepted, or the page says how many words are needed to submit. The single writing exercises accept a text of any length.

**Actual:** the button stays off with no explanation. It works with 49 and 51 words, so there is a hidden limit.

![Button is off and gives no reason](images/BUG-23-button-off.jpg)

**Suggested fix:** show the limit next to the button, or allow short texts with a warning.

**Retest, 25 Dec 2026:** TC-86 (Playwright) and UI-67 passed: the page says that 20 words in one task are needed.

<a id="bug-24"></a>
## BUG-24: App crashes when a new user adds their own first word

| Severity | Priority | Area | Test case | Status |
|---|---|---|---|---|
| High | High | Notebook | TC-87 | Closed |

**Steps**
1. Start guest mode, so the notebook is empty
2. Open `/notebook` and search for "qtestword"
3. Type a meaning and click "Lưu vào Sổ của tôi"

**Expected:** the word is saved and "Sổ của tôi" shows 1.

**Actual:** the whole page is replaced by "Application error: a client-side exception has occurred". After a reload, the notebook is still empty, so the word is lost. It happens every time. It does not happen if the user has saved a word from the dictionary first. The console shows "TypeError: Cannot set properties of undefined (setting 'my:…')". Playwright found this bug, and a manual test confirmed it.

![Left: before saving. Right: after saving](images/BUG-24-crash.jpg)

**Suggested fix:** create the empty list of own words before adding the first one, and add an error page in Vietnamese with a reload button.

**Retest, 25 Dec 2026:** TC-87 (Playwright) passed.

<a id="bug-25"></a>
## BUG-25: Keyboard focus leaves an open pop-up

| Severity | Priority | Area | Test case | Status |
|---|---|---|---|---|
| Medium | Medium | Settings, accessibility | TC-92 | Fixed, waiting for QA |

**Steps**
1. Open `/settings`
2. Open "Ngôn ngữ" or "Giao diện"
3. Press Tab or Shift+Tab
4. Close the pop-up

**Expected:** focus moves into the pop-up, stays there, and goes back to the row that opened it.

**Actual:** focus stays outside. Tab moves to the buttons behind the pop-up, and focus does not return after closing. `dialog.contains(document.activeElement)` is false.

![After Tab, nothing in the pop-up is selected](images/BUG-25-focus-outside.jpg)

**Suggested fix:** move focus into the pop-up when it opens, keep it there, and return it at the end.

**Developer check, 25 Dec 2026:** TC-92 (Playwright) passed on the live site.

<a id="bug-26"></a>
## BUG-26: Register form has no password confirmation

| Severity | Priority | Area | Test case | Status |
|---|---|---|---|---|
| Medium | Medium | Register | TC-93 | Fixed, waiting for QA |

**Steps**
1. Open `/register`
2. Look at the password boxes

**Expected:** a second box asks for the password again, and different passwords are rejected.

**Actual:** there is only one password box, so a typing mistake locks the user out of the new account.

![Only one password box](images/BUG-26-one-password-box.jpg)

**Suggested fix:** add a second box, and show a clear message if it is empty or different.

**Developer check, 25 Dec 2026:** TC-93 (Playwright, with a mocked API) passed on the live site.

<a id="bug-27"></a>
## BUG-27: New account gets the learning progress of another account

| Severity | Priority | Area | Test case | Status |
|---|---|---|---|---|
| High | High | Account, sync | TC-88, TC-89 | Fixed, waiting for QA |

**Steps**
1. Log in as user A, who has learned 35 words
2. Let the session of A expire, or stay logged in
3. Open `/register` in the same browser and create user B
4. Open the home page as user B

**Expected:** user B starts with 0 words.

**Actual:** user B has the 35 words of user A, with the same review dates. The data is also saved on the server under user B. If user B already has progress, both are mixed: 3 words became 38. The same happens when a second tab is still open with user A. It does not happen after a normal log out. User A loses nothing. The bug was seen on the live site with a new account, and then repeated on a local copy with 5 different steps.

![New user B already has 35 words](images/BUG-27-progress-of-another-account.jpg)

**Suggested fix:** save the owner next to the progress in the browser. At login, keep it only if it belongs to the same account or to guest mode, and delete it in all other cases. Reload other tabs when the account changes.

**Developer check, 25 Dec 2026:** TC-88 and TC-89 (Playwright, with a mocked API) passed on the live site. All 5 ways to repeat the bug, and moving guest progress to a new account, were also checked on a local copy with a real server.

<a id="bug-28"></a>
## BUG-28: AI chat stays in the browser after log out

| Severity | Priority | Area | Test case | Status |
|---|---|---|---|---|
| Medium | High | AI Studio, privacy | TC-90 | Fixed, waiting for QA |

**Steps**
1. Log in as user A and send a message in AI Studio
2. Log out
3. Start guest mode in the same browser and open `/ai`

**Expected:** the chat is empty.

**Actual:** the chat of user A is shown to the next person. Unfinished mock tests stay in the browser in the same way.

![A guest sees the chat of user A](images/BUG-28-chat-after-log-out.jpg)

**Suggested fix:** delete chats and unfinished tests at log out.

**Developer check, 25 Dec 2026:** TC-90 (Playwright, with a mocked API) passed on the live site.

<a id="bug-29"></a>
## BUG-29: First login in English resets the learning goals

| Severity | Priority | Area | Test case | Status |
|---|---|---|---|---|
| Medium | High | Account, languages | TC-91 | Fixed, waiting for QA |

**Steps**
1. Open the app in a new browser and choose English
2. Log in to an account with target band 8.0

**Expected:** the home page opens and the target is still 8.0.

**Actual:** the goal page opens as for a new user, and the saved target becomes 7.5. The words are kept. Korean uses the same code.

![The goal page is shown to an existing user](images/BUG-29-goals-reset.jpg)

**Suggested fix:** load the saved profile first, and save the language after that.

**Developer check, 25 Dec 2026:** TC-91 (Playwright, with a mocked API) passed on the live site.

