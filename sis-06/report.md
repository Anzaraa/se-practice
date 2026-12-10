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
| T1 | normal | Empty list. Test Student 1, student1@example.com, 2 | `Registered: Test Student 1, 2 seat(s). Seats left: 18`; the list has 1 row | | | | |
| T2 | boundary | Empty list. Test Student 2, student2@example.com, 1; then Test Student 3, student3@example.com, 4 | Both accepted: `Registered: Test Student 2, 1 seat(s). Seats left: 19`, then `Registered: Test Student 3, 4 seat(s). Seats left: 15` | | | | |
| T3 | boundary | Empty list. Test Student 4, student4@example.com, 0; then the same with 5 | `Choose 1 to 4 seats` both times; the list stays empty | | | | |
| T4 | invalid | Empty list. Seats = "abc" (valid name and email); then an empty name; then the email student2example.com | `Choose 1 to 4 seats`; `Enter a name (2-40 characters)`; `Enter a valid email`; the list stays empty | | | | |
| T5 | repeated | After T1. Test Student 1, student1@example.com, 1 | `This email is already registered`; student1@example.com appears in the list once | | | | |
| T6 | repeated | After T1. Test Student 1, STUDENT1@EXAMPLE.COM, 1 | `This email is already registered` (the email check ignores case); the list is unchanged | | | | |
| T7 | error | 18 seats taken (5 registrations: 4+4+4+4+2). Test Student 8, student8@example.com, 3 | `Only 2 seats left`; the list and seats left are unchanged | | | | |
| T8 | boundary | Same state as T7. Test Student 9, student9@example.com, 2 | `Registered: Test Student 9, 2 seat(s). Seats left: 0` | | | | |

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->

What you sent, exactly:

```text
(paste here)
```

The answer, pasted unedited:

```text
(paste here)
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

### 6.3 The first fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

### 6.4 The second fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | |
| Trust boundaries | |
| Attack surfaces | |
| Likely misuse | |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | | | |
| Injection or XSS | | | |
| Permissions | | | |
| Public sharing | | | |
| Secrets | | | |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | | | |
| DAST | | | |
| SCA | | | |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | | | |
| Customization | | | |
| Maintainability | | | |
| Security controls | | | |
| Portability / versioning | | | |
| Cost | | | |

### 8.3 My selection

**Selected:** code-based / low-code

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | |
| Fixes | |
| Remaining limitations | |
| Residual security risks | |

### 9.2 Release decision

**Decision:** Ready / Ready with conditions / Not ready

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

**Next improvement:**

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
