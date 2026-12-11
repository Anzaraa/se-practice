# SIS #06 — Report

**Name:** Anzara Nurbek
**Group:** SE-Monday, 16:00-19:00
**Date:** 2026-12-10

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Application (name, and what it does in one line) | EventSeat: a small web page where students register for a campus event |
| The feature (one line) | Register for an event with 1–4 seats, rejecting invalid input, duplicate emails and requests over capacity |
| Starting version (`new`, or the commit hash of the unchanged starting version) | new |
| Code-based stack (language, framework) | HTML + JavaScript (vanilla, no framework, no dependencies) |
| Low-code platform and plan | Google Forms + Google Sheets, free Google account |
| Assistant (tool) | Claude |
| Exact model (with its version, or `not displayed`) | Claude Opus 5.5 |
| Environment (OS, browser, editor, runtime versions) | Windows 11 26H2 (build 26300), Chrome 158.0.8127.108, VS Code 1.149.0, Git Bash (git 2.47.1.windows.2), Node v26.13.0 |

---

## 2. Task 1 — baseline and requirements

### 2.1 User, problem, feature and scope

The user is a university student who wants to attend a campus event, for example a career talk, and a student organizer who needs a reliable list of attendees. Today registration is often done in a chat or on paper, so people register twice, ask for more seats than exist, or leave the email field empty, and the organizer has to clean the list by hand.

The feature is event registration. The student enters a name, an email and a number of seats from 1 to 4. The system checks the input, rejects a second registration with the same email, and accepts the request only if enough seats remain out of a fixed capacity of 20. After every attempt the student sees a clear message: either a confirmation with the number of seats left, or an error that explains what to fix.

In scope: one event, the three input fields, validation, the duplicate check, the capacity check and the messages. Out of scope: user accounts and login, payments, cancelling or editing a registration, several events, email notifications and real personal data. All test data is fictional, for example student1@example.com.

### 2.2 Acceptance criteria

Four to six, AC1–AC6. **Kind:** `normal`, `invalid input` or `failure`. At least one `invalid input`
and one `failure`.

| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | A valid request from "Test Student 1", student1@example.com, for 2 seats when 20 seats remain shows "Registered: Test Student 1, 2 seat(s). Seats left: 18" and adds the student to the list. | normal | Start with an empty list, submit the request, read the message and check that the list has one row: Test Student 1, student1@example.com, 2. |
| AC2 | A request for 0, 5 or "abc" seats shows "Choose 1 to 4 seats" and adds nothing to the list. | invalid input | Start with an empty list, submit three requests with a valid name and email and seats = 0, 5, "abc". Read the message each time and check that the list stays empty. |
| AC3 | A request with an empty name shows "Enter a name (2-40 characters)", and a request with the email "student2example.com" shows "Enter a valid email". Neither adds anything to the list. | invalid input | Start with an empty list. Submit a request with an empty name, then one with the email student2example.com, each with valid other fields. Read both messages and check that the list stays empty. |
| AC4 | A second request from student1@example.com shows "This email is already registered" and adds nothing to the list. | failure | Register student1@example.com for 1 seat, then submit another valid request with the same email. Read the message and check that the email appears in the list only once. |
| AC5 | A request for 3 seats when 2 seats are left shows "Only 2 seats left" and adds nothing to the list. A request for 2 seats in the same state is accepted and shows "Seats left: 0". | failure | Fill 18 seats in advance (5 registrations with different emails: 4+4+4+4+2), then submit a request for 3 seats and read the message. Then submit a request for 2 seats from a new email, student9@example.com, and read the confirmation. |
| AC6 | After any rejected request, the list and the number of seats left are the same as before. | failure | Before each rejected request from AC2–AC5, write down the rows and seats left. After the request, compare: nothing has changed. |


### 2.3 Feature contract

| Part | Specification |
| --- | --- |
| Inputs (types, allowed ranges) | `name`: text, 2–40 characters after trimming spaces; `email`: text, must look like `x@y.z`, compared case-insensitively; `seats`: whole number 1–4 |
| Outputs | On success: `Registered: <name>, <seats> seat(s). Seats left: <n>` and the registration is added to the list. On error: one error message, the list is unchanged |
| Rules | R1 capacity is 20 seats in total. R2 seats must be an integer from 1 to 4. R3 one registration per email (case-insensitive). R4 a request is accepted only if seats ≤ seats left. Rules are checked in order: input → duplicate → capacity |
| Error feedback | `Enter a name (2-40 characters)` · `Enter a valid email` · `Choose 1 to 4 seats` · `This email is already registered` · `Only <n> seats left` |

Example data, at least three rows:

| # | Input | Expected result |
| --- | --- | --- |
| 1 | Test Student 1, student1@example.com, 2 (empty list) | `Registered: Test Student 1, 2 seat(s). Seats left: 18` |
| 2 | Test Student 2, student2@example.com, 5 | `Choose 1 to 4 seats`, list unchanged |
| 3 | Test Student 1, STUDENT1@example.com, 1 (after example 1) | `This email is already registered`, list unchanged |
| 4 | Test Student 3, student3@example.com, 3 (when 2 seats are left) | `Only 2 seats left`, list unchanged |

---

## 3. Task 2 — code-based implementation

### 3.1 Structure

The file in `code/` for each part (add the function name if you like: `code/logic.js: decide`).

| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | `code/validate.js: validateRequest` | Trims the input and checks the name (2-40 characters), the email format (x@y.z) and seats (a whole number 1-4). Returns the cleaned values or the error message from the contract. |
| Core logic | `code/logic.js: register` | Keeps the list in memory, rejects a duplicate email (case-insensitive), checks that the seats fit into the seats left out of 20, adds the registration and builds the confirmation. No DOM code. |
| User-facing output | `code/output.js: showMessage, showList` | Shows the message (green for success, red for an error), the seats-left counter and the list. Uses `textContent`, never `innerHTML`. |


### 3.2 Build and run

The commands, exactly as in `code/README.md`:


```text
start index.html
python -m http.server 8000
```

### 3.3 Demonstration

`evidence/code-demo.png` – the form in Chrome after a valid registration of Test Student 1, student1@example.com, 2 seats: the green message "Registered: Test Student 1, 2 seat(s). Seats left: 18", the counter "Seats left: 18 of 20" and one row in the list.

### 3.4 AI prompts, edits and my own decisions

**Kind:** `prompt` (what you asked), `edit` (a substantive change to the AI's output) or `decision`
(a choice you made yourself). At least three rows, at least one `prompt` and one `decision`.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | prompt | Asked Claude to write the code-based version from the contract in section 2.3, with validation, logic and output in separate files and no dependencies. | The task requires the three parts apart and the same contract as the low-code version. |
| 2 | decision | Kept the output "seat(s)" literal as in the contract and wrote AC5 with 2 seats left instead of 1. | With n = 1 the template "Only <n> seats left" would give "Only 1 seats left"; I did not want to change the contract after writing the tests. |
| 3 | decision | Before accepting the code I opened index.html in Chrome and ran the T1 input by hand; the message and the list matched the expected result. | I did not want to accept AI code without seeing it work myself. |

---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | Google Forms + Google Sheets |
| Plan (`free` and its name) | free (free Google account) |
| Built-in AI used? (`no` / `yes`: what it generated) | no |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | `lowcode/EventSeat.xlsx` (the whole spreadsheet with the formulas), `lowcode/EventSeat-Check.csv` (the values of the Check sheet) |


### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | Google Form "EventSeat - Campus career talk" with three short-text questions: Name, Email, Seats (1-4). None is required and none has response validation, so every rule is applied in the sheet, the same as in the contract. Email collection is off; several responses are allowed. |
| Rules | Sheet "Check", column D (Result): one nested IF per row, in the contract order input -> duplicate -> capacity: name length 2-40 after TRIM, email REGEXMATCH `^[^\s@]+@[^\s@]+\.[^\s@]+$`, seats REGEXMATCH `^\d+$` and 1-4, duplicate COUNTIFS on earlier accepted emails (case-insensitive), capacity 20 - SUM of earlier accepted seats. |
| Outputs | Column D shows the same messages as the contract (`Registered: <name>, <seats> seat(s). Seats left: <n>` or the error). Column E (Accepted seats) is the seats of an accepted row and 0 for a rejected one, so a rejected row never changes the seats left. |
| Sample data | Fictional test data only, entered through the published form link (Test Student 1, student1@example.com, ...). |
| Expressions | A2-C2: `=IF('Ответы на форму (1)'!A2="";"";'Ответы на форму (1)'!B2)` (and C, D); E2: `=IF(LEFT(D2;10)="Registered";VALUE(C2);0)`; D2: the nested IF with REGEXMATCH, COUNTIFS and SUM above. Formulas copied down to row 40. |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| After submitting, the student only sees "Ответ записан." (the form cannot show a result computed in the sheet) | The result is read in the sheet "Check", column D; this is recorded as a gap in 4.4 |
| A form cannot reject a response before it is saved: every submission becomes a row | Column E counts seats only for accepted rows, so rejected rows do not change seats left or block a later email |
| Preview mode cannot submit responses | All tests go through the published form link |
| The sheet uses the Russian locale, so formulas need `;` instead of `,` | Formulas written with `;` |
| Formulas are not added automatically for new rows | Copied down to row 40, which covers all test cases; row 41+ would not be checked |
| No version history in git and no diff of a formula change | The spreadsheet is exported to `lowcode/EventSeat.xlsx` after each change |


### 4.4 Incomplete, mocked or simulated

Nothing is mocked or simulated: every result in column D is computed by the formulas from a real form submission.
Incomplete: the error and confirmation messages are not shown to the student in the form, only to the organizer in the sheet "Check". The contract says the student sees the message, so the user-facing feedback is incomplete on the low-code side. Rows after 40 are not checked.

---

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | Empty list. Test Student 1, student1@example.com, 2 | `Registered: Test Student 1, 2 seat(s). Seats left: 18`; the list has 1 row | Registered: Test Student 1, 2 seat(s). Seats left: 18; the list has 1 row | PASS | Registered: Test Student 1, 2 seat(s). Seats left: 18 (Check, row 4); 1 registration | PASS |
| T2 | boundary | Empty list. Test Student 2, student2@example.com, 1; then Test Student 3, student3@example.com, 4 | Both accepted: `Registered: Test Student 2, 1 seat(s). Seats left: 19`, then `Registered: Test Student 3, 4 seat(s). Seats left: 15` | Registered: Test Student 2, 1 seat(s). Seats left: 19; then Registered: Test Student 3, 4 seat(s). Seats left: 15 | PASS | Registered: Test Student 2, 1 seat(s). Seats left: 19; then Registered: Test Student 3, 4 seat(s). Seats left: 15 (both in Check) | PASS |
| T3 | boundary | Empty list. Test Student 4, student4@example.com, 0; then the same with 5 | `Choose 1 to 4 seats` both times; the list stays empty | Choose 1 to 4 seats for 0 and for 5; the list stays empty | PASS | Choose 1 to 4 seats for 0 and for 5 (both in Check); no registration is counted | PASS |
| T4 | invalid | Empty list. Seats = "abc" (valid name and email); then an empty name; then the email student2example.com | `Choose 1 to 4 seats`; `Enter a name (2-40 characters)`; `Enter a valid email`; the list stays empty | Choose 1 to 4 seats; Enter a name (2-40 characters); Enter a valid email; the list stays empty | PASS | Choose 1 to 4 seats (abc); Enter a name (2-40 characters) (empty name); Enter a valid email (student2example.com), all three in Check; no registration is counted | PASS |
| T5 | repeated | After T1. Test Student 1, student1@example.com, 1 | `This email is already registered`; student1@example.com appears in the list once | This email is already registered; student1@example.com appears once | PASS | This email is already registered (Check, row 5); the repeated registration is not counted (Accepted seats = 0) | PASS |
| T6 | repeated | After T1. Test Student 1, STUDENT1@EXAMPLE.COM, 1 | `This email is already registered` (the email check ignores case); the list is unchanged | This email is already registered (uppercase email treated as the same); the list is unchanged | PASS | This email is already registered (uppercase email treated as the same); the repeated registration is not counted | PASS |
| T7 | error | 18 seats taken (5 registrations: 4+4+4+4+2). Test Student 8, student8@example.com, 3 | `Only 2 seats left`; the list and seats left are unchanged | Only 2 seats left; the list and seats left unchanged | PASS | Only 2 seats left (Check); Accepted seats = 0, seats left unchanged | PASS |
| T8 | boundary | Same state as T7. Test Student 9, student9@example.com, 2 | `Registered: Test Student 9, 2 seat(s). Seats left: 0` | Registered: Test Student 9, 2 seat(s). Seats left: 0 | PASS | Registered: Test Student 9, 2 seat(s). Seats left: 0 (Check) | PASS |

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->
The review was done in a Claude chat on claude.ai (Claude Sonnet 5.5). The assistant had no access to my repository or terminal: I uploaded copies of `code/index.html`, `code/validate.js`, `code/logic.js` and `code/output.js`, and it could only read them. A first, informal pass on the same files happened earlier without a written prompt; I re-ran the review with the explicit read-only prompt below, and its answer is pasted here. I made every change myself afterwards, and `git diff` shows only the edits described in §6.3 and §6.4.

What you sent, exactly:

```text
Review the four files I uploaded (code/index.html, code/validate.js, code/logic.js, code/output.js) read-only: do not change or rewrite any file. Look at five areas: correctness, security, maintainability, testing and failure handling. For each possible problem give the area, the file and how I can check it myself.
```

The answer, pasted unedited:

```text
Read-only review of the four files as you uploaded them: code/index.html, code/validate.js, code/logic.js and code/output.js. I did not change or rewrite any file.

1. Correctness, code/logic.js: the capacity message is built as "Only " + left + " seats left", so with 1 seat left it says "Only 1 seats left" and with 0 left "Only 0 seats left". T7 only covers 2 seats left. Check: register 4+4+4+4+3 seats with five different emails, then ask for 2 seats.

2. Correctness, code/validate.js: the email pattern ^[^\s@]+@[^\s@]+\.[^\s@]+$ accepts addresses with two dots in a row, such as a@b..c. Check: submit a valid name, 1 seat and the email a@b..c.

3. Failure handling, code/logic.js: registrations are kept in a JavaScript array in page memory, so F5 loses all of them and two tabs do not share the 20 seats. Check: register once, press F5 and look at the list.

4. Testing, code/: there is no automated test file, although logic.js and validate.js export their functions with module.exports. Check: run ls code/.

5. Failure handling, code/index.html: the message div has no role="status" or aria-live attribute, so a screen reader would not announce success or error messages. Check: read the div with id="message".

6. Correctness, code/validate.js: the email has no maximum length, while the name is limited to 40 characters. Check: submit an email of about 300 characters.

7. Security, code/output.js: user text is written with textContent, never innerHTML, so typed HTML should be shown as plain text and I see no injection point. Check: use <b>x</b> as the name; it should appear literally, not in bold. I found no keys, passwords or external scripts in the four files.

8. Security, code/logic.js and code/index.html: there is no login, rate limit or captcha, so anyone with the page can register with invented emails until all 20 seats are taken. Check: register five requests with made-up emails and watch the counter reach 0.

9. Maintainability, code/index.html: the inline script declares const event = createEvent(), which shadows the browser's global window.event. It works now but is easy to confuse later. Check: read the inline script at the end of index.html.

Label each item yourself only after you have opened the file or run the check.
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).



| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | The "not enough seats" message is ungrammatical when 1 seat is left ("Only 1 seats left"); no test case covers it. | correctness | Filled 19 seats (5 registrations with different emails: 4+4+4+4+3), then requested 2 seats for jung6@example.com. | confirmed | `code/logic.js` (the `"Only " + left + " seats left"` line); `evidence/code-finding1.png`: the page showed "Only 1 seats left", the list and "Seats left: 1 of 20" were unchanged. T7 only covers the case of 2 seats left. |
| 2 | The email pattern accepts addresses with consecutive dots, such as `a@b..c`. | correctness | On an empty list, submitted Test Student 2, email `a@b..c`, 1 seat. | confirmed | `code/validate.js` (`emailPattern`); `evidence/code-finding2.png`: the page showed "Registered: Test Student 2, 1 seat(s). Seats left: 19" and the list contains a@b..c. The contract (§2.3) only requires the form `x@y.z`, so this is a weak check, not a contract violation. |
| 3 | The registrations are kept only in the page memory: after F5 all of them are lost, so the capacity of 20 is not protected between page loads or users. | failure handling | Registered Test Student 1 (student1@example.com, 2 seats), pressed F5 and looked at the list. | confirmed | `code/logic.js` (`createEvent` keeps `registrations` in a JavaScript array); `evidence/code-finding3.png`: after F5 the list is empty. |
| 4 | There are no automated tests: T1-T8 are run by hand, although `logic.js` and `validate.js` export their functions with `module.exports`. | testing | Ran `ls code/` in `sis-06`. | confirmed | `ls code/` printed `index.html logic.js output.js README.md validate.js`: no test file; `module.exports` in `code/logic.js` and `code/validate.js`. |
| 5 | The message area has no `role="status"` or `aria-live`, so a screen reader would not announce a success or an error message. | failure handling | Read `code/index.html`, the `<div id="message">` line, before the fix in §6.3. | confirmed | `code/index.html`: `<div id="message" class="msg"></div>` had no live-region attribute; `code/output.js` only sets `textContent` and the class of that element. |

### 6.3 The first fix

**Finding:** #5

**What I changed, and why:** I added `role="status"` and `aria-live="polite"` to the message `<div>` in `code/index.html`, so that a screen reader announces the success and error messages. The wording of the messages, the rules and the behaviour of the page are unchanged.

The diff (`git diff`), or `not feasible` and why:

```text
diff --git a/sis-06/code/index.html b/sis-06/code/index.html
index 4866ad6..9775b53 100644
--- a/sis-06/code/index.html
+++ b/sis-06/code/index.html
@@ -30,7 +30,7 @@
     <button type="submit">Register</button>
   </form>
 
-  <div id="message" class="msg"></div>
+  <div id="message" class="msg" role="status" aria-live="polite"></div>
   <div id="counter"></div>
 
   <table>
```

The re-test (the real output, or the T-cases run again and their results):

```text
T1 after the change (index.html, F5, Test Student 1, student1@example.com, 2): the page showed
"Registered: Test Student 1, 2 seat(s). Seats left: 18", the counter "Seats left: 18 of 20" and one row in the list: PASS (evidence/code-fix1-T1.png).
```

### 6.4 The second fix

**Finding:** #4

**What I changed, and why:** I added `code/test_logic.js`, an automated test that runs the eight cases T1-T8 from §5 against `logic.js` and `validate.js` with Node's built-in `assert`, so the rules can be re-checked with one command instead of by hand. I also documented it in `code/README.md`: the file table lists the test, a new "Test" section gives the command, and the first paragraph says Node.js is needed only for the tests. Claude drafted the test file; I checked every expected message against the §5 table before saving it. The behaviour of the page is unchanged.

The diff (`git diff`), or `not feasible` and why:

```text
diff --git a/sis-06/code/README.md b/sis-06/code/README.md
index afb00e9..59f971a 100644
--- a/sis-06/code/README.md
+++ b/sis-06/code/README.md
@@ -1,7 +1,7 @@
 # EventSeat - code-based version
 
 Register for a campus event with 1-4 seats (capacity 20). Plain HTML and JavaScript,
-no framework, no third-party dependencies, nothing to install.
+no framework, no third-party dependencies, nothing to install (Node.js is needed only for the tests).
 
 | File | Part |
 | --- | --- |
@@ -9,6 +9,7 @@ no framework, no third-party dependencies, nothing to install.
 | `logic.js` | core rules: capacity, duplicate email, seats left (`register`) |
 | `output.js` | user-facing output: message and list (`showMessage`, `showList`) |
 | `index.html` | the page that connects the three parts |
+| `test_logic.js` | automated tests: T1-T8 from the report, run with Node (`node test_logic.js`) |
 
 ## Run
 
@@ -26,3 +27,7 @@ python -m http.server 8000
 
 The list is kept in memory: reloading the page starts again with 20 free seats.
 All test data is fictional (`student1@example.com`, ...).
+
+## Test
+
+From the `sis-06/code` folder, run `node test_logic.js`. It prints `T1 PASS` ... `T8 PASS` and exits with code 1 if any case fails.
\ No newline at end of file
```

The re-test (the real output, or the T-cases run again and their results):

```text
$ node code/test_logic.js
T1 PASS
T2 PASS
T3 PASS
T4 PASS
T5 PASS
T6 PASS
T7 PASS
T8 PASS
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | What we need to protect: the list of registrations (names and emails, which are made up in our tests but would be real people in actual use), an accurate seat count so the 20 seats can't be overbooked, the link to the published form, and the Check spreadsheet. |
| Trust boundaries | In the code-based version, the boundary is where whatever someone types into the browser form reaches our JavaScript. In the low-code version, it's where answers from the public Google Form land in the Google Sheet. |
| Attack surfaces | The three input fields (name, email, seats), the public form link, the spreadsheet's sharing settings, and the exported files `EventSeat.xlsx` and `EventSeat-Check.csv`, which could end up in the wrong hands. |
| Likely misuse | With no login or captcha, someone could fill all 20 seats with fake sign-ups or just spam the form. Someone could also type HTML or script code into the name field, or register twice using email variations like `a+1@x.com`. |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | `validate.js` trims and checks name, email and seats before the logic runs; rejected requests change nothing. | ok | T3, T4, T7: the list stays unchanged; `code/validate.js` |
| Injection or XSS | `output.js` writes user text with `textContent`, never `innerHTML`. Typed `<b>x</b>` as the name and submitted it with a valid email and 1 seat. | ok | `code/output.js`; `evidence/code-xss.png`: the text `<b>x</b>` is shown literally in the green message and in the list, not as bold HTML |
| Permissions | The code-based page has no login or roles (out of scope in §2.1). Opened "Настройки доступа" of the Google Sheet: general access is "Доступ ограничен", so only the owner and people added by name can open or edit the sheet. | ok | `evidence/lowcode-sheet-sharing.png`: the sharing dialog of the sheet shows restricted access |
| Public sharing | Opened the published-form settings in Google Forms: "Принимать ответы" is on and respondents are set to "Доступно по ссылке"; the response spreadsheet is restricted ("Доступ ограничен"). | issue | `evidence/lowcode-sharing.png`: anyone with the form link can submit, with no login, captcha or limit on the number of responses, so fake registrations could fill all 20 seats (§7.1 "Likely misuse"). The spreadsheet with names and emails is not public. |
| Secrets | Ran `git grep -iE` for the words key, token, secret and password in the repository; listed `code/` with `ls code/`. | ok | The only matches are in task files (`README.md`, `report.md`, `submission.yml`, `tests/*.py`), where the words are text or checker code; no match in `code/`, no `.env` file in `code/` |


### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | Static analysis: examining the source code without running it, to find flaws. | I read `index.html`, `validate.js`, `logic.js` and `output.js` by hand; I did not run an automated tool. | No injection sink found (`textContent` only); findings 1, 2 and 5 from §6.2. |
| DAST | Dynamic analysis: testing the running application with hostile or odd input from outside. | I tried the running page with `<b>x</b>` as the name, `a@b..c` as the email, and 0, 5 and "abc" as seats. | `<b>x</b>` was shown as plain text (no injection, `evidence/code-xss.png`); `a@b..c` was accepted (weak email check, finding 2); 0, 5 and "abc" were rejected with "Choose 1 to 4 seats" (T3, T4). |
| SCA | Software composition analysis: checking third-party libraries for known vulnerabilities. | The project has no dependencies (no `package.json`, no CDN scripts), so there was nothing to scan. | n/a |

### 7.4 Agent tool permissions and prompt-injection exposure

The assistant (Claude) worked in a chat: it could read only the files I pasted or uploaded (`index.html`, the three JavaScript files and `report.md`) and could not run code, open the repository or change any file; I applied every change myself. The application itself does not call any AI model, so text typed into the form never reaches a model as instructions. The only exposure would be pasting untrusted text into the assistant, for example a user's name that contains instructions.

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 22 | 22 |
| Implementation | 11 | 28 |
| Debugging | 0 | 40 |
| Testing | 34 | 38 |

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.


| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | 8/8 | 8/8 | §5 table |
| Customization | Full control; the student sees the message on the page | The form cannot show the computed result to the student, only the organizer sees it in "Check" | §4.3, §4.4 |
| Maintainability | Three small files, readable diffs in git | One nested formula copied to row 40; two reference errors (`#REF!`, a shifted row) during testing | §8.1 debugging time, §4.3 |
| Security controls | Validation in code, `textContent` output, no login | Google account permissions and sharing; the form has no response validation | §7.2 |
| Portability / versioning | Plain files in git | `EventSeat.xlsx` export after each change; no formula diff | §4.3 |
| Cost | Free | Free Google plan | §1, §4.1 |

### 8.3 My selection

**Selected:** code-based

For this feature, I'd go with the code-based version. Both versions passed all 8 tests, but the low-code one took me about 40 minutes of debugging, while the code-based one needed none. Low-code also has no way to show students their result after they register. With code, everything lives in git, so every change leaves a diff I can look back at, and each rule is written once instead of being copied into 40 rows of a spreadsheet. Low-code would only make more sense if the organizer needed a quick form and had no developer to help.

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | Five confirmed findings in §6.2: #1 "Only 1 seats left" is ungrammatical; #2 the email check accepts `a@b..c`; #3 registrations are lost after F5 (memory only); #4 there were no automated tests; #5 the message area had no `aria-live`. All T1-T8 pass on both versions (8/8). |
| Fixes | #5: added `role="status"` and `aria-live="polite"` to the message `<div>` in `code/index.html` (§6.3, T1 re-tested: PASS). #4: added `code/test_logic.js`, which runs T1-T8 with Node (§6.4, 8/8 PASS). |
| Remaining limitations | #1 and #2 are not fixed: changing the message or the email rule would change the contract and the low-code version as well. #3: the code-based list lives only in one browser tab. Low-code: the student cannot see the result in the form (§4.4), and the Check formulas only cover rows 2-40. |
| Residual security risks | The form link is public with no login, captcha or response limit, so fake registrations can fill all 20 seats (§7.2 Public sharing). Email variants such as `name+1@example.com` count as different people. The code-based page has no authentication. |

### 9.2 Release decision

**Decision:** Ready with conditions

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->
The code-based version passes all eight test cases (T1–T8), both when I tested by hand and when I ran `code/test_logic.js`, and the two fixes (#5 and #4) didn't break anything else. For now it's only ready for a demo on one device, like a single laptop at the event entrance. Registrations are kept only in the page's memory, so pressing F5 wipes them all (finding #3). Before anyone uses it for real, it needs a server or some kind of shared storage, a limit or check to stop fake registrations, and the fix for the message shown when only one seat is left (finding #1).
---

## 10. Reflection

The AI helped most with the code. Claude Opus 5.5 (claude-opus-5-5) wrote the three JavaScript files from the §2.3 contract (§3.4). They passed T1–T8, so I spent 0 minutes debugging the code (§8.1). Claude Opus 5.5 (claude-opus-5-5) reviewed it and found five problems I could confirm, like #1 and #2 (§6.2). It also drafted test_logic.js, which passes 8/8 (§6.4).
The AI made mistakes in the spreadsheet. It told me to rename the sheet in the Check formulas, and I got #REF! errors. Its advice to delete a row moved the references to the wrong rows (§8.2, Maintainability). Fixing this was part of my 40 minutes of low-code debugging (§8.1). I left its long-email idea out of §6.2 because my test didn't give a clear answer.
I didn't just trust the AI. I ran T1–T8 by hand on both versions (§5). For security I ran git grep, tested the name field (code-xss.png) and checked the sharing settings (§7.2).

**Next improvement:**
Next time I would fix finding #3 by saving the registrations somewhere outside the page, so they are not lost when the page reloads, and I would add a test for it.
---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | Claude (claude.ai chat), 2026-12-10 |
| Exact model | Claude Opus 5.5 (claude-opus-5-5) |
| Prompt (summary) | Write the code-based version of EventSeat from the contract in §2.3, with validation, logic and output in separate files and no dependencies. |
| Output I used | `code/index.html`, `code/validate.js`, `code/logic.js`, `code/output.js`, used as written. |
| Problems I found in it | The message template "Only <n> seats left" gives "Only 1 seats left" when one seat is left (later confirmed as finding #1 in §6.2). |
| Changes I made | None to the code; I kept the contract wording and wrote AC5 and T7 with 2 seats left (§3.4, decision 2). |
| Verification sources | Ran T1 by hand in Chrome before accepting the code (§3.4, decision 3), then all T1-T8 (§5, 8/8 PASS). |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | Claude (claude.ai chat), 2026-12-11 |
| Exact model | Claude Sonnet 5.5 (claude-sonnet-5-5) |
| Prompt (summary) | Review `index.html`, `validate.js`, `logic.js` and `output.js` without changing any file, and list possible defects with a way to check each one. |
| Output I used | Findings #1-#5 in §6.2, the `aria-live` fix (§6.3) and the draft of `code/test_logic.js` (§6.4). |
| Problems I found in it | The long-email finding gave no clear result, so I left it out of §6.2. Its suggested fix for #1 would have changed the contract and made the low-code version disagree, so I did not use it. Earlier the same day its spreadsheet advice (renaming the sheet in the formulas, deleting a response row) caused `#REF!` errors and shifted references. |
| Changes I made | I chose #5 and #4 as the two fixes instead of #1, added the `aria-live` attribute myself and checked every expected message in `test_logic.js` against §5. |
| Verification sources | Screenshots `code-finding1.png`, `code-finding2.png`, `code-finding3.png`, `code-xss.png`; `ls code/`; `git grep`; `node code/test_logic.js` (8/8 PASS); T1 re-run after the fix (§6.3). |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| none | The last run of `python tests/check_sis.py` (commit a650138) passed 22 of 22 checks. |
