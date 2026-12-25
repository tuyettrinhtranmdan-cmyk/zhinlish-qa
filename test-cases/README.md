# Test cases

Excel version with the same content: [Zhinlish_Test_Cases.xlsx](Zhinlish_Test_Cases.xlsx). Results are from the second round on 25 Dec 2026, after the bug fixes. The Bug column shows which bug the case found in the first round.

- [UI cases](#ui-cases): 71 screens, each with a screenshot. Pictures of the problems are in the [bug reports](../bug-reports/README.md). UI-56 to UI-58 show the iPhone before the fixes and need a new check.
- [Functional cases](#functional-cases): 93 cases.

## UI cases

| ID | Page | Screen | Title | Steps | Expected result | Result | Bug | Screenshot |
|---|---|---|---|---|---|---|---|---|
| UI-01 | /login | Phone, 500 px | Login page | Open /login | Boxes, both buttons and the register link line up and are easy to read | Passed |  | <img src="screenshots/UI-01.jpg" width="200" alt="Login page"> |
| UI-02 | /login | Phone, 500 px | Empty login form | Click "Đăng nhập" with both boxes empty | Message is in Vietnamese | Passed | BUG-05 | <img src="screenshots/UI-02.jpg" width="200" alt="Empty login form"> |
| UI-03 | /register | Phone, 500 px | Register page | Click "Đăng ký" on /login | Username and password rules are readable | Passed |  | <img src="screenshots/UI-03.jpg" width="200" alt="Register page"> |
| UI-04 | Goal page | Phone, 500 px | Goal page | Click "Dùng thử ngay" | Chosen options stand out by color | Passed |  | <img src="screenshots/UI-04.jpg" width="200" alt="Goal page"> |
| UI-05 | / | Phone, 500 px | Home | Click "Hôm nay" in the bottom menu | Cards fit the screen; the menu shows the current page | Passed |  | <img src="screenshots/UI-05.jpg" width="200" alt="Home"> |
| UI-06 | / | Computer, 1366 px | Home | Click "Hôm nay" in the side menu | Two columns; nothing overlaps | Passed |  | <img src="screenshots/UI-06.jpg" width="320" alt="Home"> |
| UI-07 | /lessons | Phone, 500 px | Lessons | Click "Bài học" | Topic cards and progress bars are readable | Passed |  | <img src="screenshots/UI-07.jpg" width="200" alt="Lessons"> |
| UI-08 | /lessons | Computer, 1366 px | Lessons | Click "Bài học" in the side menu | Topic cards line up in three columns | Passed |  | <img src="screenshots/UI-08.jpg" width="320" alt="Lessons"> |
| UI-09 | /lessons/0 | Phone, 500 px | One topic | Click "Education & Learning" | Word, reading and listening lessons are in clear groups | Passed |  | <img src="screenshots/UI-09.jpg" width="200" alt="One topic"> |
| UI-10 | /deck/idm | Phone, 500 px | Idioms | Click "Idioms" on /lessons | Parts are in two even columns | Passed |  | <img src="screenshots/UI-10.jpg" width="200" alt="Idioms"> |
| UI-11 | /practice | Phone, 500 px | Practice | Click "Luyện" | Skill cards and progress are readable | Passed |  | <img src="screenshots/UI-11.jpg" width="200" alt="Practice"> |
| UI-12 | /practice | Computer, 1366 px | Practice | Click "Bài luyện" in the side menu | Cards line up; labels stay inside the cards | Passed |  | <img src="screenshots/UI-12.jpg" width="320" alt="Practice"> |
| UI-13 | /revise | Phone, 500 px | Review with a due word | Click "Ôn tập" when 1 word is due | Red dot in the menu; the review button stands out | Passed |  | <img src="screenshots/UI-13.jpg" width="200" alt="Review with a due word"> |
| UI-14 | /revise | Computer, 1366 px | Review, nothing due | Click "Ôn tập" in the side menu | Countdown to the next review is shown | Passed |  | <img src="screenshots/UI-14.jpg" width="320" alt="Review, nothing due"> |
| UI-15 | /tests | Phone, 500 px | Tests | Click "Thêm", then "Thi thử" | Icons and arrows have the same space around them as in other lists | Passed | BUG-14 | <img src="screenshots/UI-15.jpg" width="200" alt="Tests"> |
| UI-16 | /tests | Computer, 1366 px | Tests | Click "Thi thử" in the side menu | Icons and arrows have the same space around them as in other lists | Passed | BUG-14 | <img src="screenshots/UI-16.jpg" width="320" alt="Tests"> |
| UI-17 | /tests/mini/1 | Phone, 500 px | Mini test | Click "Mini Test 1" | Icons and arrows have the same space around them as in other lists | Passed | BUG-14 | <img src="screenshots/UI-17.jpg" width="200" alt="Mini test"> |
| UI-18 | /tests/mini/1 | Phone, 500 px | Mini test, reading | Click "Reading" in Mini Test 1 | Timer, passages and buttons stay visible | Passed |  | <img src="screenshots/UI-18.jpg" width="200" alt="Mini test, reading"> |
| UI-19 | /tests/mock | Phone, 500 px | Academic mock test | Click "Đề luyện Academic 01" | Icons and arrows have the same space around them as in other lists | Passed | BUG-14 | <img src="screenshots/UI-19.jpg" width="200" alt="Academic mock test"> |
| UI-20 | /listening | Phone, 500 px | Listening list | Click "Listening" on /practice | Next exercise stands out; topic buttons scroll sideways | Passed |  | <img src="screenshots/UI-20.jpg" width="200" alt="Listening list"> |
| UI-21 | /listening/0 | Phone, 500 px | Listening result | Submit a listening exercise | Names, places and months in the answers start with a capital letter | Passed | BUG-21 | <img src="screenshots/UI-21.jpg" width="200" alt="Listening result"> |
| UI-22 | /reading | Phone, 500 px | Reading list | Click "Reading" on /practice | Next exercise stands out; topic buttons scroll sideways | Passed |  | <img src="screenshots/UI-22.jpg" width="200" alt="Reading list"> |
| UI-23 | /reading/0 | Phone, 500 px | Reading result | Submit a reading exercise | Score, right answers and reasons are readable | Passed |  | <img src="screenshots/UI-23.jpg" width="200" alt="Reading result"> |
| UI-24 | /writing | Phone, 500 px | Writing list | Click "Writing" on /practice and scroll down | Each task has a name that tells it apart from the others | Passed | BUG-18 | <img src="screenshots/UI-24.jpg" width="200" alt="Writing list"> |
| UI-25 | /writing/wp0 | Phone, 500 px | Writing task | Open the first "Opinion" task | Task type in the title matches the question | Passed | BUG-19 | <img src="screenshots/UI-25.jpg" width="200" alt="Writing task"> |
| UI-26 | /writing/wp0 | Phone, 500 px | Writing self-check | Submit an essay | The four criteria are readable and can be ticked | Passed |  | <img src="screenshots/UI-26.jpg" width="200" alt="Writing self-check"> |
| UI-27 | /speaking | Phone, 500 px | Speaking list | Click "Speaking" on /practice | Parts, topics and question sets are readable | Passed |  | <img src="screenshots/UI-27.jpg" width="200" alt="Speaking list"> |
| UI-28 | /speaking/sp0 | Phone, 500 px | Speaking question | Click "Your studies" | Question, tip and record button are readable | Passed |  | <img src="screenshots/UI-28.jpg" width="200" alt="Speaking question"> |
| UI-29 | /grammar | Phone, 500 px | Grammar list | Click "Ngữ pháp" on /practice | English and Vietnamese names are readable | Passed |  | <img src="screenshots/UI-29.jpg" width="200" alt="Grammar list"> |
| UI-30 | /grammar/conj | Phone, 500 px | Grammar theory | Click "Because / Although" | Formula, use and examples are in clear groups | Passed |  | <img src="screenshots/UI-30.jpg" width="200" alt="Grammar theory"> |
| UI-31 | /grammar/conj | Phone, 500 px | Wrong grammar answer | Choose a wrong answer | Wrong answer is red, right answer is green, with a reason | Passed |  | <img src="screenshots/UI-31.jpg" width="200" alt="Wrong grammar answer"> |
| UI-32 | /cloze | Phone, 500 px | Fill in the gap | Click "Điền từ theo ngữ cảnh" on /practice | Text is written for learners | Passed | BUG-20 | <img src="screenshots/UI-32.jpg" width="200" alt="Fill in the gap"> |
| UI-33 | /paraphrase | Phone, 500 px | Paraphrase | Click "Paraphrase" on /practice | Question types and the start button are readable | Passed |  | <img src="screenshots/UI-33.jpg" width="200" alt="Paraphrase"> |
| UI-34 | /paraphrase | Phone, 500 px | Paraphrase question | Click "Bắt đầu 5 câu" | Original sentence and answer box are readable | Passed |  | <img src="screenshots/UI-34.jpg" width="200" alt="Paraphrase question"> |
| UI-35 | /learn | Phone, 500 px | Word card, front | Start a word lesson | Word, sound buttons and "Lật thẻ" are easy to see | Passed |  | <img src="screenshots/UI-35.jpg" width="200" alt="Word card, front"> |
| UI-36 | /learn | Phone, 500 px | Word card, back | Click "Lật thẻ" | Meaning, example and collocation are readable | Passed |  | <img src="screenshots/UI-36.jpg" width="200" alt="Word card, back"> |
| UI-37 | /learn | Phone, 500 px | Choose the meaning | Continue the lesson | Four answers have the same size | Passed |  | <img src="screenshots/UI-37.jpg" width="200" alt="Choose the meaning"> |
| UI-38 | /learn | Phone, 500 px | Listen and type | Continue the lesson | Sound buttons and answer box are easy to see | Passed |  | <img src="screenshots/UI-38.jpg" width="200" alt="Listen and type"> |
| UI-39 | /learn | Phone, 500 px | Lesson result | Finish the lesson with mistakes | Score and next review time are shown | Passed |  | <img src="screenshots/UI-39.jpg" width="200" alt="Lesson result"> |
| UI-40 | /session | Phone, 500 px | Review result | Finish a review with no mistakes | Score, gift and next review time are shown | Passed |  | <img src="screenshots/UI-40.jpg" width="200" alt="Review result"> |
| UI-41 | /notebook | Phone, 500 px | Notebook | Click "Thêm", then "Sổ tay" | Hint in the search box is fully visible | Passed | BUG-16 | <img src="screenshots/UI-41.jpg" width="200" alt="Notebook"> |
| UI-42 | /notebook | Computer, 1366 px | Notebook | Click "Sổ tay" in the side menu | Hint in the search box is fully visible | Passed |  | <img src="screenshots/UI-42.jpg" width="320" alt="Notebook"> |
| UI-43 | /notebook | Phone, 500 px | Look-up result | Search for "ladle" | Meaning, example and save button are readable | Passed |  | <img src="screenshots/UI-43.jpg" width="200" alt="Look-up result"> |
| UI-44 | /notebook | Phone, 500 px | Saved mistakes | Click "Lỗi cần nhớ" | Wrong and right sentences are easy to tell apart | Passed |  | <img src="screenshots/UI-44.jpg" width="200" alt="Saved mistakes"> |
| UI-45 | /ai | Phone, 500 px | AI answer | Ask the AI tutor a question | No raw symbols in the text | Passed | BUG-13 | <img src="screenshots/UI-45.jpg" width="200" alt="AI answer"> |
| UI-46 | /ai | Computer, 1366 px | AI answer | Click "AI Studio" in the side menu | No raw symbols in the text | Passed | BUG-13 | <img src="screenshots/UI-46.jpg" width="320" alt="AI answer"> |
| UI-47 | /ai | Phone, 500 px | Free tries used up | Use both free tries | Message explains the limit and what to do next | Passed |  | <img src="screenshots/UI-47.jpg" width="200" alt="Free tries used up"> |
| UI-48 | /garden | Phone, 500 px | Garden | Click the garden button at the top | Item counts, cat and tabs fit the screen | Passed |  | <img src="screenshots/UI-48.jpg" width="200" alt="Garden"> |
| UI-49 | /garden | Computer, 1366 px | Garden | Click "Nông trại" in the side menu | Cat and flower are side by side | Passed |  | <img src="screenshots/UI-49.jpg" width="320" alt="Garden"> |
| UI-50 | /garden | Phone, 500 px | Bag | Click "Túi đồ" | Items are in clear groups with their numbers | Passed |  | <img src="screenshots/UI-50.jpg" width="200" alt="Bag"> |
| UI-51 | /garden | Phone, 500 px | Flower album | Click "Album hoa" | Flowers that are not collected yet look different | Passed |  | <img src="screenshots/UI-51.jpg" width="200" alt="Flower album"> |
| UI-52 | /garden | Phone, 500 px | Rename the cat | Click "Đổi tên" | Dialog is in front; the page behind is darker | Passed |  | <img src="screenshots/UI-52.jpg" width="200" alt="Rename the cat"> |
| UI-53 | /more | Phone, 500 px | More | Click "Thêm" | All six links are readable | Passed |  | <img src="screenshots/UI-53.jpg" width="200" alt="More"> |
| UI-54 | /sources | Phone, 500 px | Sources | Click "Nguồn dữ liệu & bản quyền" | Text is in Vietnamese and written for learners | Passed | BUG-20 | <img src="screenshots/UI-54.jpg" width="200" alt="Sources"> |
| UI-55 | /settings | Phone, 500 px | Settings, guest | Click the avatar | Every row has the right label and value | Passed | BUG-15 | <img src="screenshots/UI-55.jpg" width="200" alt="Settings, guest"> |
| UI-56 | /settings | iPhone (Safari) | Settings, notifications | Log in on an iPhone, open settings, turn on "Thông báo" and tap "Không làm phiền" | Time boxes stay inside the card and do not touch | Not run | BUG-10 | <img src="screenshots/UI-56.jpg" width="200" alt="Settings, notifications"> |
| UI-57 | /settings | iPhone (Safari) | Settings, appearance | Log in on an iPhone and scroll to "Ứng dụng" | Every row has the right label and value | Not run | BUG-15 | <img src="screenshots/UI-57.jpg" width="200" alt="Settings, appearance"> |
| UI-58 | /settings | iPhone (Safari) | Settings, account | Log in on an iPhone and tap "Đổi mật khẩu" | Password rule is fully visible | Not run | BUG-16 | <img src="screenshots/UI-58.jpg" width="200" alt="Settings, account"> |
| UI-59 | /settings | Phone, 500 px | Wrong backup code | Click "Chuyển tiến độ từ bản cũ", paste a wrong code and import it | Short message at the bottom of the screen | Passed |  | <img src="screenshots/UI-59.jpg" width="200" alt="Wrong backup code"> |
| UI-60 | /settings | Phone, 500 px | Dark mode, settings | Click "Giao diện" and choose "Tối" | All text is readable | Passed |  | <img src="screenshots/UI-60.jpg" width="200" alt="Dark mode, settings"> |
| UI-61 | /garden | Phone, 500 px | Dark mode, garden | Open /garden in dark mode | All text is readable | Passed |  | <img src="screenshots/UI-61.jpg" width="200" alt="Dark mode, garden"> |
| UI-62 | Unknown address | Phone, 500 px | Page not found | Open /khong-ton-tai as a guest | Vietnamese message in the style of the app, with a link home | Passed | BUG-02 | <img src="screenshots/UI-62.jpg" width="200" alt="Page not found"> |
| UI-63 | Unknown address | Phone, 500 px | Page not found, dark mode | Open /khong-ton-tai in dark mode | Header and guest message are readable | Passed | BUG-02 | <img src="screenshots/UI-63.jpg" width="200" alt="Page not found, dark mode"> |
| UI-64 | Unknown address | Computer, 1366 px | Page not found, dark mode | Open /khong-ton-tai in dark mode | Header and guest message are readable | Passed | BUG-02 | <img src="screenshots/UI-64.jpg" width="320" alt="Page not found, dark mode"> |
| UI-65 | /tests/mock | Phone, 500 px | Mock listening result | Give 9 right and 1 wrong answer in part 1, then submit | "Part 1" button shows the same score as the result | Passed | BUG-22 | <img src="screenshots/UI-65.jpg" width="200" alt="Mock listening result"> |
| UI-66 | /tests/mock | Phone, 500 px | Mock reading result | Submit the Reading part | Score is easy to see; the gift message does not cover the buttons | Passed |  | <img src="screenshots/UI-66.jpg" width="200" alt="Mock reading result"> |
| UI-67 | /tests/mock | Phone, 500 px | Mock writing, short text | Write 30 words in total and look at the button | The page says why the button is off | Passed | BUG-23 | <img src="screenshots/UI-67.jpg" width="200" alt="Mock writing, short text"> |
| UI-68 | /tests/mock | Phone, 500 px | Mock speaking | Click "Speaking" | Questions, sound buttons and note boxes are readable | Passed |  | <img src="screenshots/UI-68.jpg" width="200" alt="Mock speaking"> |
| UI-69 | /tests/mock | Phone, 500 px | All parts done | Finish all four parts and reload | Scores and "Đã làm" labels are shown | Passed |  | <img src="screenshots/UI-69.jpg" width="200" alt="All parts done"> |
| UI-70 | /speaking/sp0 | Phone, 500 px | Microphone is not allowed | Click "Ghi âm câu trả lời" with the microphone blocked | Message explains what to do instead | Passed |  | <img src="screenshots/UI-70.jpg" width="200" alt="Microphone is not allowed"> |
| UI-71 | /login | Phone, 500 px | Login page during guest mode | Open /login as a guest | Message explains what happens to the guest progress | Passed |  | <img src="screenshots/UI-71.jpg" width="200" alt="Login page during guest mode"> |

## Functional cases

| ID | Area | Type | Priority | Title | Steps | Expected result | Result | Bug | Automated |
|---|---|---|---|---|---|---|---|---|---|
| TC-01 | Login | UI | High | Login form is shown | Open /login | Username box, password box, "Đăng nhập" button and guest button are visible | Passed |  | Yes |
| TC-02 | Login | Validation | High | Empty form is blocked | 1. Open /login<br>2. Click "Đăng nhập" without filling in anything | Form is not sent; cursor moves to the first empty box | Passed |  | Yes |
| TC-03 | Login | Negative | High | Rejected login | 1. Enter a username and a wrong password<br>2. Submit | Error message from the server is shown; user stays on /login | Passed |  | Yes (mocked API) |
| TC-04 | Login | Negative | Medium | Server error (500) | 1. Make /auth/login return 500<br>2. Submit the form | "Có lỗi xảy ra" is shown | Passed |  | Yes (mocked API) |
| TC-05 | Login | Negative | Medium | No connection to the server | 1. Block /auth/login<br>2. Submit the form | "Không kết nối được máy chủ…" is shown | Passed |  | Yes (mocked API) |
| TC-06 | Login | Functional | Medium | Double click on the login button | 1. Slow the server down<br>2. Click "Đăng nhập" twice | Button is locked; only one request is sent | Passed |  | Yes (mocked API) |
| TC-07 | Login | Functional | Low | Slow server message | 1. Delay the answer by 7 seconds<br>2. Submit the form | A "server is waking up" message appears after about 4 seconds | Passed |  | Yes (mocked API) |
| TC-08 | Login | Navigation | Medium | Links between login and register | 1. Open /login and click "Đăng ký"<br>2. Click "Đăng nhập" | User goes to /register, then back to /login | Passed |  | Yes |
| TC-09 | Login | Accessibility | Medium | Keyboard only | 1. Type a username<br>2. Press Tab and type a password<br>3. Press Enter | Focus moves to the password box; Enter submits the form | Passed |  | Yes (mocked API) |
| TC-10 | Login | Functional | High | Successful login | 1. Enter a real test account<br>2. Submit | User leaves the login page and enters the app | Not run |  | Yes (needs test account) |
| TC-11 | Register | UI | High | Register form is shown | Open /register | Name, username and password boxes and the username rule are visible; there is no email box | Passed |  | Yes |
| TC-12 | Register | Boundary | High | Shortest username (3 characters) | Register with a username of:<br>1. 2 characters<br>2. 3 characters | 1. Rejected with a clear Vietnamese message<br>2. Accepted | Not run |  | No |
| TC-13 | Register | Boundary | Medium | Longest username (30 characters) | Register with a username of:<br>1. 30 characters<br>2. 31 characters | 1. Accepted<br>2. Rejected with a clear Vietnamese message | Not run |  | No |
| TC-14 | Register | Negative | High | Characters that are not allowed | Register with "trịnh", "minh anh" and "minh@anh" | Each one is rejected with a clear Vietnamese message | Not run |  | No |
| TC-15 | Register | Negative | High | Username is already taken | 1. Register "test_user"<br>2. Register "test_user" again | The second attempt is rejected with a clear Vietnamese message | Not run |  | No |
| TC-16 | Register | Boundary | High | Password with 7 characters | 1. Fill in the form with a 7-character password<br>2. Submit | Form is not sent; cursor moves to the password box | Passed |  | Yes |
| TC-17 | Register | Boundary | High | Password with 8 characters | 1. Fill in the form with an 8-character password<br>2. Submit | Exactly one request is sent | Passed |  | Yes (mocked API) |
| TC-18 | Guest | Functional | High | Start without an account | 1. Open /login<br>2. Click "Dùng thử ngay"<br>3. Choose a goal and click "Bắt đầu học" | Home page opens and says that progress is saved on this device only | Passed |  | Yes |
| TC-19 | Guest | Functional | High | Target band is saved | 1. Start as a guest<br>2. Choose current band 4.5 and target 6.0<br>3. Open /settings | Target band is 6.0 | Passed |  | Yes |
| TC-20 | Guest | Negative | Medium | Target band below the current band | 1. Start as a guest<br>2. Choose current band 6.0 and target 5.5<br>3. Open /settings | App explains the problem, or keeps the chosen target | Passed | BUG-06 | Yes |
| TC-21 | Guest | Functional | Medium | Target band changed in settings | 1. Open /settings and choose another target<br>2. Reload the page | The new target is kept | Passed |  | Yes |
| TC-22 | Guest | Functional | High | Reading exercise score | 1. Open /reading/0<br>2. Answer 4 questions correctly and question 2 wrongly<br>3. Submit | "Kết quả: 4/5" is shown | Passed |  | Yes |
| TC-23 | Guest | Functional | Medium | Feedback for a wrong answer | Answer question 2 of /reading/0 with "False" | "Chưa đúng", the right answer and the sentence from the text are shown | Passed |  | Yes |
| TC-24 | Guest | Functional | High | Progress is kept after leaving the page | 1. Finish a reading exercise<br>2. Open the home page again | Home page shows 1 of 2 activities done | Passed |  | Yes |
| TC-25 | Guest | Functional | Medium | Leave guest mode | 1. Open /settings<br>2. Click "Thoát dùng thử" and confirm<br>3. Start as a guest again | User goes back to /login; the old progress is gone | Passed |  | Yes |
| TC-26 | Guest | Security | High | Guest opens the admin page | Open /admin as a guest | Page says that only admin accounts can enter | Passed |  | Yes |
| TC-27 | Guest | Negative | Medium | Lesson that does not exist | Open /reading/999 and /lessons/999 as a guest | "Không tìm thấy" is shown | Passed |  | Yes |
| TC-28 | Access | Security | High | Signed-out visitor opens a private page | Open /lessons while signed out (automation checks all 10 private pages) | Visitor is sent to /login | Passed |  | Yes |
| TC-29 | Access | Functional | Medium | Requested page is remembered | 1. Sign out<br>2. Open /lessons | Login page keeps the requested address, so the user can return to it | Passed | BUG-03 | Yes |
| TC-30 | Access | Negative | Medium | Unknown address | 1. Open /khong-ton-tai while signed out<br>2. Open it as a guest | A readable "page not found" message in Vietnamese is shown | Passed | BUG-02 | Yes |
| TC-31 | General | Accessibility | Low | Page titles | Compare the browser tab titles of /login and /register | Each page has its own title | Passed | BUG-04 | Yes |
| TC-32 | General | Localization | Low | Language of validation messages | 1. Use a browser set to English<br>2. Submit the empty login form | Message is in Vietnamese, like the rest of the app | Passed | BUG-05 | Yes |
| TC-33 | General | Responsive | High | Phone screen, 375 px wide | Open /login and /register at 375 x 812 | No sideways scrolling | Passed |  | Yes |
| TC-34 | General | Responsive | Medium | Small phone screen, 320 px wide | Open /login and /register at 320 x 568 | No sideways scrolling | Passed |  | Yes |
| TC-35 | API | Security | High | Private endpoints without a token | GET /auth/me, /state, /admin/stats, /ai/status without a token | 401 and "Chưa đăng nhập" for each | Passed |  | Yes |
| TC-36 | API | Smoke | High | Health check | GET /health | 200 and {"ok": true} | Passed |  | Yes |
| TC-37 | General | Accessibility | Medium | Selected option for screen readers | 1. Open the goal page as a guest<br>2. Read the band buttons in the accessibility tree | The selected band is marked as selected | Passed | BUG-07 | Yes |
| TC-38 | Vocabulary | Functional | High | Finish a word lesson | 1. Open /lessons/0 and start a word lesson<br>2. Study the card, choose the meaning, then type the word<br>3. Finish the lesson | Result page shows the score and when each word will be reviewed | Passed |  | No |
| TC-39 | Vocabulary | Functional | Medium | Typed answer in capitals with extra spaces | At the "listen and type" step, type "  ACCREDITATION  " | The answer is accepted | Passed |  | No |
| TC-40 | Vocabulary | Functional | High | Forgotten word comes back | 1. In a lesson, click "Không nhớ" for a word<br>2. Finish the lesson | The word is asked again; its next review is in 10 minutes | Passed |  | No |
| TC-41 | Vocabulary | Functional | High | Word becomes due for review | 1. Finish TC-40<br>2. Wait 10 minutes<br>3. Look at the menu, the home page and /revise | Red dot on "Ôn tập"; home page and review page both show 1 word waiting | Passed |  | No |
| TC-42 | Vocabulary | Functional | High | Review a due word | 1. Open /revise and start the review<br>2. Answer everything correctly | Score is 1/1 and the next review moves to 1 day later | Passed |  | No |
| TC-43 | Vocabulary | Functional | Medium | Save a word from a lesson | 1. Turn a word card over<br>2. Click "Lưu vào Sổ tay"<br>3. Open "Sổ của tôi" in the notebook | The word is in the list | Passed |  | No |
| TC-44 | Practice | Validation | Medium | Reading with missing answers | Open a reading exercise and answer fewer than 5 questions | "Nộp bài" stays disabled | Passed |  | No |
| TC-45 | Practice | Negative | Medium | Listening with no answers | 1. Open a listening exercise<br>2. Click "Nộp bài" without typing anything | The form is blocked, or the app asks the user to confirm | Passed | BUG-09 | Yes |
| TC-46 | Practice | Functional | High | Wrong grammar answer | 1. Open /grammar/conj and start the exercise<br>2. Choose "despite" for question 1<br>3. Open "Lỗi cần nhớ" in the notebook | The right answer and the reason are shown; the mistake is saved in the notebook | Passed |  | Yes |
| TC-47 | Practice | Functional | Medium | Topic filter on fill-in-the-gap | 1. Open /cloze (216 questions)<br>2. Choose "Giáo dục" | Number of questions changes to 24 | Passed |  | No |
| TC-48 | Practice | Functional | Medium | Topic filter on reading | 1. Open /reading (144 exercises)<br>2. Choose "Giáo dục", then "Tất cả" | Only education texts are listed (20), then all 144 again | Passed |  | No |
| TC-49 | Practice | Functional | High | Writing draft after the back button | 1. Open /writing/wp0 and type a sentence<br>2. Click the back button in the app<br>3. Open the same task again | The text is still there | Passed |  | Yes |
| TC-50 | Practice | Functional | High | Writing draft after a reload | 1. Open /writing/wp0 and type a sentence<br>2. Wait about 30 seconds<br>3. Reload the page | The text is still there, as "bản nháp tự lưu" promises | Passed | BUG-08 | Yes |
| TC-51 | Practice | Functional | Medium | Submit a short essay | 1. Type 7 words in a 250-word task<br>2. Submit | App warns about the length, accepts the essay and shows a self-check with 4 criteria | Passed |  | No |
| TC-52 | Notebook | Functional | High | Look up an English word | Search for "ladle" | Meaning "muôi, vá múc canh" is shown | Passed |  | Yes |
| TC-53 | Notebook | Functional | Medium | Look up a Vietnamese word | Search for "cái muôi", the example written in the search box | "ladle" is found | Passed | BUG-11 | Yes |
| TC-54 | Notebook | Negative | Medium | Word that is not in the dictionary | Search for a made-up word | App says the word is missing and offers a form to add it | Passed |  | No |
| TC-55 | Notebook | Functional | High | Add your own word | 1. Save "ladle" from the dictionary first, then search for "qtestword"<br>2. Type a meaning and save | A message confirms it; the word is in "Sổ của tôi" | Passed |  | No |
| TC-56 | Notebook | Functional | Low | Change tab after a search | 1. Search for a made-up word<br>2. Open "Sổ của tôi", which has 1 word | The saved word is listed | Passed | BUG-17 | Yes |
| TC-57 | Notebook | Negative | Medium | Add the same word twice | Save "qtestword" with the same meaning two times | The second save is stopped, or the app gives a warning | Passed | BUG-12 | Yes |
| TC-58 | Notebook | Functional | Low | Learning history | 1. Finish a lesson<br>2. Open "Lịch sử" | The lesson is listed with its time | Passed |  | No |
| TC-59 | AI Studio | Functional | High | Ask the AI tutor | 1. Open /ai as a guest<br>2. Ask "Phân biệt affect và effect" | An answer in Vietnamese; free tries go from 2 to 1 | Passed |  | No |
| TC-60 | AI Studio | Boundary | High | Free tries run out | Use both free tries | Counter shows 0/2; the send button is off; the app explains how to get more | Passed |  | No |
| TC-61 | AI Studio | UI | Low | Format of the AI answer | Read the answers from TC-59 and TC-60 | Bold and italic text is shown properly, with no raw symbols | Passed | BUG-13 | No |
| TC-62 | Garden | Functional | Medium | Feed the cat | Open /garden and click a food item | Fullness goes up and the item count goes down by 1 | Passed |  | No |
| TC-63 | Garden | Functional | Medium | Plant and water a flower | 1. Plant a seed<br>2. Water it | The flower grows and the water count goes down by 1 | Passed |  | No |
| TC-64 | Garden | Functional | Low | Rename the cat | 1. Click "Đổi tên" and type "Miu"<br>2. Open the home page and "Thêm" | The new name is used on every page | Passed |  | No |
| TC-65 | Garden | Functional | Low | Garden tabs | Open "Túi đồ", "Album hoa" and "Lịch sử quà" | Each tab shows its own content; received gifts are in the history | Passed |  | No |
| TC-66 | Settings | Negative | Medium | Wrong backup code | 1. Open /settings and click "Chuyển tiến độ từ bản cũ"<br>2. Paste "not-a-real-code" and click "Nhập tiến độ" | "Mã không đúng định dạng" is shown and nothing changes | Passed |  | No |
| TC-67 | Settings | Functional | Medium | Dark mode is remembered | 1. Open /settings, click "Giao diện" and choose "Tối"<br>2. Reload and open other pages | Dark mode stays on | Passed |  | No |
| TC-68 | Tests | Functional | High | Mini test timer | Open Mini Test 1 and start Reading | The timer starts at 25:00 and counts down | Passed |  | No |
| TC-69 | Tests | Functional | High | Full mock test | 1. Open "Đề luyện Academic 01"<br>2. Answer part 1 of Listening (9 right, 1 wrong) and passage 1 of Reading (13 right), then submit<br>3. Submit Writing and Speaking | App asks to confirm unanswered questions; scores are 9/40 and 13/40; all four parts are marked as done, also after a reload | Passed |  | No |
| TC-70 | Practice | Negative | Low | Writing task that does not exist | Open /writing/task1 | "Không tìm thấy đề" is shown | Passed |  | No |
| TC-71 | Navigation | Functional | High | Side menu on a computer | At 1366 x 768, click every link in the side menu | Each link opens its page and is highlighted | Passed |  | Yes |
| TC-72 | Navigation | Smoke | High | Every main page opens | Open all 18 main pages as a guest | Each page shows its own heading, with no error | Passed |  | Yes |
| TC-73 | Navigation | Functional | High | Menu on a phone | At 500 px wide, click each item in the bottom menu, the garden button and the avatar | Each one opens the right page | Passed |  | No |
| TC-74 | Navigation | Usability | Low | Position after going back | 1. Scroll down on /practice and open "Paraphrase"<br>2. Go back | The list is at the same place as before | Passed |  | No |
| TC-75 | Practice | Functional | High | Listening audio | Click "Phát", "0.8x" and "Dừng" in a listening exercise | Audio plays, slows down and stops | Not run |  | No |
| TC-76 | Practice | Functional | Medium | Speaking recording | 1. Open /speaking/sp0 and allow the microphone<br>2. Record and play the answer | The recording can be played back | Not run |  | No |
| TC-77 | Account | Functional | High | Progress on two devices | Learn on one device, then log in on another | Progress is the same | Not run |  | No |
| TC-78 | Account | Functional | High | Guest progress moves to a new account | 1. Learn as a guest<br>2. Create an account | The guest progress is kept | Not run |  | No |
| TC-79 | Account | Functional | High | Change password | 1. Change the password in settings<br>2. Log in again | The new password works and the old one does not | Not run |  | No |
| TC-80 | Account | Functional | Medium | Review reminders | Turn on notifications and set quiet hours | Reminders arrive only outside the quiet hours | Not run |  | No |
| TC-81 | Account | Functional | High | Log out | Click "Đăng xuất", then press the browser back button | User is on /login and cannot see private pages | Not run |  | No |
| TC-82 | Account | Functional | High | Delete the account | Delete a test account, then try to log in | The app asks to confirm; login no longer works | Not run |  | No |
| TC-83 | Navigation | Functional | Medium | Links on the Practice and More pages | Click all 8 links on /practice and all 6 links on /more | Each link opens the page with that name | Passed |  | Yes |
| TC-84 | Practice | Negative | Medium | Microphone is not allowed | 1. Open /speaking/sp0 in a browser that blocks the microphone<br>2. Click "Ghi âm câu trả lời" | A clear message is shown and the user can type the answer instead | Passed |  | No |
| TC-85 | Tests | Functional | Medium | Score of each part in a mock test | 1. In Listening part 1, give 9 right answers and 1 wrong answer<br>2. Submit and read the "Part 1" button | The button shows the number of right answers: 9/10 | Passed | BUG-22 | Yes |
| TC-86 | Tests | Usability | Low | Very short text in mock writing | Write 18 words in Task 1 and 12 words in Task 2, then try to submit | The text is accepted, or the app says why it cannot be sent | Passed | BUG-23 | Yes |
| TC-87 | Notebook | Functional | High | First word of a new user | 1. Start as a new guest, with an empty notebook<br>2. Search for "qtestword", type a meaning and save | The word is saved and "Sổ của tôi" shows 1 | Passed | BUG-24 | Yes |
| TC-88 | Account | Functional | High | New account after another session expired | 1. Log in as user A, who has saved words<br>2. Let the session of A expire<br>3. Create user B in the same browser | User B starts with no words and sees the goal page | Passed | BUG-27 | Yes |
| TC-89 | Account | Functional | High | New account while another account is signed in | 1. Log in as user A, who has saved words<br>2. Open /register in the same browser and create user B | User B starts with no words; user A keeps all words | Passed | BUG-27 | Yes |
| TC-90 | Account | Security | Medium | AI chat after log out | 1. Log in and have a chat in AI Studio<br>2. Log out | The chat is removed from the browser | Passed | BUG-28 | Yes |
| TC-91 | Account | Functional | High | First login on a new device in English | 1. Set the app to English in a new browser<br>2. Log in to an account with target band 8.0 | The target stays 8.0 and the goal page is not shown | Passed | BUG-29 | Yes |
| TC-92 | Settings | Accessibility | Medium | Keyboard focus in a pop-up | 1. Open /settings and open "Giọng đọc tiếng Anh" with the keyboard<br>2. Press Tab 12 times, then Shift+Tab 12 times<br>3. Press Escape | Focus stays in the pop-up, then goes back to the row that opened it | Passed | BUG-25 | Yes |
| TC-93 | Register | Negative | High | The two passwords are not the same | 1. Fill in the form and leave the second password empty<br>2. Enter a different second password<br>3. Enter the same password | 1 and 2. Clear message, nothing is sent<br>3. Exactly one request is sent | Passed | BUG-26 | Yes (mocked API) |
