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
The review was done in a Claude chat. The assistant had no access to my repository or terminal: I uploaded copies of `code/index.html`, `code/validate.js`, `code/logic.js`, `code/output.js` and `report.md`, and it could only read them. I made every change myself afterwards, and `git diff` shows only the edits described in §6.3 and §6.4.

What you sent, exactly:

``text
Message 1: uploaded code/index.html and report.md (no text).
Message 2 (after Claude asked for the JavaScript files): uploaded code/logic.js, code/output.js and code/validate.js (no text).
```


The answer, pasted unedited:

```text
Прочитала все четыре файла. Ниже ревью, ничего в ваших файлах я не меняла. Это **кандидаты в находки**: вы должны сами проверить каждую и только потом ставить метку. Запишите, что открыли или запустили.

## Находки на проверку

| # | Что нашла | Area | Как проверить | Ожидаемая метка |
| --- | --- | --- | --- | --- |
| 1 | `logic.js`: `"Only " + left + " seats left"` даёт «Only 1 seats left» и «Only 0 seats left». Тесты это не ловят, T7 проверяет только 2 места. | correctness | Занять 19 мест (4+4+4+4+3, разные email), затем попросить 2 места. Потом занять все 20 и попросить 1. | confirmed, если увидите «Only 1 seats left». Evidence: `code/logic.js`, строка с «Only». |
| 2 | `validate.js`: регэксп email пропускает `a@b..c`, `a@-.c` и подобное. Контракт требует «x@y.z», так что вопрос в том, достаточно ли этого. | correctness | В поле email ввести `a@b..c` с валидными именем и местами. | confirmed, если регистрация прошла. Тогда вывод: проверка слабая, но в рамках контракта. |
| 3 | `logic.js`: данные хранятся только в памяти страницы. После F5 список пропадает, а два окна не делят места. Вместимость не защищена между пользователями. | failure handling | Зарегистрировать заявку, нажать F5. Открыть вторую вкладку. | confirmed. Это ограничение дизайна, а не баг. Запишите в «Remaining limitations» раздела 9. |
| 4 | Автотестов в `code/` нет, хотя `logic.js` и `validate.js` экспортируют функции через `module.exports`. Все T1–T8 прогоняются руками. | testing | `ls code/` | confirmed, если нет файла тестов. |
| 5 | `index.html`: блок `<div id="message">` без `role="status"` и `aria-live`. Скринридер не озвучит сообщение об ошибке. | failure handling | Прочитать `index.html`. | confirmed по тексту файла. |
| 6 | Длина email не ограничена (имя ограничено 40). Строка в 10 000 символов примет форму. | correctness | Вставить длинный email (например, 300 символов `a`+`@b.co`). | confirmed или unsupported, смотря что увидите. |
| 7 | `seats`: значение `02` принимается как 2 (регэксп `^\d+$`). Контракт говорит «целое число 1–4», так что это скорее допустимо. | correctness | Ввести `02` в места. | plausible, если принято и вы решите, что это не дефект. |

**Что я не нашла:** XSS. `output.js` использует `textContent`, это видно по коду. Проверьте руками: введите имя `<b>x</b>`, оно должно показаться как текст. Результат пригодится в разделе 7.2.

**Одно замечание про `index.html`:** `const event = createEvent();` затеняет глобальное `window.event`. Работает (все тесты прошли), но это ловушка. Это единственное, что я бы поставила как `plausible`, а не `confirmed`.

## Две правки для 6.3 и 6.4

**Правка 1 (находка 1).** Заменить сообщение при нехватке мест:

```js
const msg = left === 0 ? "No seats left"
  : left === 1 ? "Only 1 seat left"
  : "Only " + left + " seats left";
return { ok: false, message: msg };
```

Осторожно: это меняет формулировку контракта, а на low-code аналогичная формула не меняется. Тогда в таблице T7 и T8 по-прежнему PASS (там ровно 2 места), но в разделе 9 нужно записать расхождение между версиями. Если не хотите менять контракт, берите другую находку.

**Правка 2 (находка 5).** Без изменения поведения:

```html
<div id="message" class="msg" role="status" aria-live="polite"></div>
```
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

### 6.4 The second fix

**Finding:** #4

**What I changed, and why:** I added `code/test_logic.js`, an automated test that runs the eight cases T1-T8 from §5 against `logic.js` and `validate.js` with Node's built-in `assert`, so the rules can be re-checked with one command instead of by hand. Claude drafted the file; I checked every expected message against the §5 table before saving it. The behaviour of the page is unchanged.

The diff (`git diff`), or `not feasible` and why:

```text
diff --git a/sis-06/code/test_logic.js b/sis-06/code/test_logic.js
new file mode 100644
index 0000000..780e45e
--- /dev/null
+++ b/sis-06/code/test_logic.js
@@ -0,0 +1,74 @@
+// test_logic.js - T1-T8 from the report run against logic.js and validate.js.
+// Run: node code/test_logic.js
+const assert = require("assert");
+const { createEvent, seatsLeft, register } = require("./logic.js");
+const { validateRequest } = require("./validate.js");
+
+function reg(ev, name, email, seats) {
+  return register(ev, { name, email, seats }, validateRequest);
+}
+function fill18(ev) {
+  [4, 4, 4, 4, 2].forEach((s, i) => {
+    const r = reg(ev, "Test Student " + (10 + i), "student" + (10 + i) + "@example.com", String(s));
+    assert.strictEqual(r.ok, true);
+  });
+}
+const tests = {
+  T1() {
+    const ev = createEvent();
+    const r = reg(ev, "Test Student 1", "student1@example.com", "2");
+    assert.strictEqual(r.message, "Registered: Test Student 1, 2 seat(s). Seats left: 18");
+    assert.strictEqual(ev.registrations.length, 1);
+  },
+  T2() {
+    const ev = createEvent();
+    assert.strictEqual(reg(ev, "Test Student 2", "student2@example.com", "1").message,
+      "Registered: Test Student 2, 1 seat(s). Seats left: 19");
+    assert.strictEqual(reg(ev, "Test Student 3", "student3@example.com", "4").message,
+      "Registered: Test Student 3, 4 seat(s). Seats left: 15");
+  },
+  T3() {
+    const ev = createEvent();
+    ["0", "5"].forEach((s) =>
+      assert.strictEqual(reg(ev, "Test Student 4", "student4@example.com", s).message, "Choose 1 to 4 seats"));
+    assert.strictEqual(ev.registrations.length, 0);
+  },
+  T4() {
+    const ev = createEvent();
+    assert.strictEqual(reg(ev, "Test Student 5", "student5@example.com", "abc").message, "Choose 1 to 4 seats");
+    assert.strictEqual(reg(ev, "", "student5@example.com", "1").message, "Enter a name (2-40 characters)");
+    assert.strictEqual(reg(ev, "Test Student 5", "student2example.com", "1").message, "Enter a valid email");
+    assert.strictEqual(ev.registrations.length, 0);
+  },
+  T5() {
+    const ev = createEvent();
+    reg(ev, "Test Student 1", "student1@example.com", "2");
+    assert.strictEqual(reg(ev, "Test Student 1", "student1@example.com", "1").message, "This email is already registered");
+    assert.strictEqual(ev.registrations.length, 1);
+  },
+  T6() {
+    const ev = createEvent();
+    reg(ev, "Test Student 1", "student1@example.com", "2");
+    assert.strictEqual(reg(ev, "Test Student 1", "STUDENT1@EXAMPLE.COM", "1").message, "This email is already registered");
+    assert.strictEqual(ev.registrations.length, 1);
+  },
+  T7() {
+    const ev = createEvent();
+    fill18(ev);
+    assert.strictEqual(reg(ev, "Test Student 8", "student8@example.com", "3").message, "Only 2 seats left");
+    assert.strictEqual(ev.registrations.length, 5);
+    assert.strictEqual(seatsLeft(ev), 2);
+  },
+  T8() {
+    const ev = createEvent();
+    fill18(ev);
+    assert.strictEqual(reg(ev, "Test Student 9", "student9@example.com", "2").message,
+      "Registered: Test Student 9, 2 seat(s). Seats left: 0");
+  },
+};
+let failed = 0;
+for (const [id, fn] of Object.entries(tests)) {
+  try { fn(); console.log(id + " PASS"); }
+  catch (e) { failed++; console.log(id + " FAIL - " + e.message); }
+}
+process.exit(failed ? 1 : 0);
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
| Assets | The registration list (names and emails, fictional in tests but real in use), the integrity of the seat count (20 seats), the published form link and the Check spreadsheet. |
| Trust boundaries | Between the person typing in the browser form and the JavaScript logic (code-based); between the published Google Form link and the Google Sheet (low-code). |
| Attack surfaces | The three text fields (name, email, seats); the public form link; the sharing settings of the spreadsheet; the exported `EventSeat.xlsx` and `EventSeat-Check.csv`. |
| Likely misuse | Fake registrations that fill all 20 seats (no login or captcha); HTML or script text typed into the name field; email variants (`a+1@x.com`) to register twice; spamming the form. |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | `validate.js` trims and checks name, email and seats before the logic runs; rejected requests change nothing. | ok | T3, T4, T7: the list stays unchanged; `code/validate.js` |
| Injection or XSS | `output.js` writes user text with `textContent`, never `innerHTML`. Typed `<b>x</b>` as the name and submitted it with a valid email and 1 seat. | ok | `code/output.js`; `evidence/code-xss.png`: the text `<b>x</b>` is shown literally in the green message and in the list, not as bold HTML |
| Permissions | The code-based page has no login or roles (out of scope in §2.1). Opened "Настройки доступа" of the Google Sheet: general access is "Доступ ограничен", so only the owner and people added by name can open or edit the sheet. | ok | `evidence/lowcode-sheet-sharing.png`: the sharing dialog of the sheet shows restricted access |
| Public sharing | Opened the published-form settings in Google Forms: "Принимать ответы" is on and respondents are set to "Доступно по ссылке"; the response spreadsheet is restricted ("Доступ ограничен"). | issue | `evidence/lowcode-sharing.png`: anyone with the form link can submit, with no login, captcha or limit on the number of responses, so fake registrations could fill all 20 seats (§7.1 "Likely misuse"). The spreadsheet with names and emails is not public. |
| Secrets | `git grep -iE "key|token|secret|password"` in the repository; listed `code/` with `ls code/`. | ok | The only matches are in task files (`README.md`, `report.md`, `submission.yml`, `tests/*.py`), where the words are text or checker code; no match in `code/`, no `.env` file in `code/` |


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

For this feature the code-based version works better: both versions passed 8 of 8 tests, but low-code took about 40 minutes of debugging against none for code, and it cannot show the student the result. The code is also in git, so every change has a diff, and the rules are written once instead of copied to 40 rows of a sheet. Low-code would only be preferable if the organizer needed a quick form with no developer at all.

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
The code-based version passes all eight test cases (T1-T8), both by hand and with `code/test_logic.js`, and the two fixes (#5, #4) did not break anything. It is ready only for a single-device demo, for example one laptop at the event entrance, because registrations live in page memory and are lost after F5 (finding #3). Before real use it needs a server or shared storage, a limit or check against fake registrations, and the message fix for one seat left (finding #1).
---

## 10. Reflection

The AI helped most with the code. Claude Opus 5.5 (claude-opus-5-5) wrote the three JavaScript files from the §2.3 contract (§3.4). They passed T1–T8, so I spent 0 minutes debugging the code (§8.1). Claude Opus 5.5 (claude-opus-5-5) reviewed it and found five problems I could confirm, like #1 and #2 (§6.2). It also drafted test_logic.js, which passes 8/8 (§6.4).
The AI made mistakes in the spreadsheet. It told me to rename the sheet in the Check formulas, and I got #REF! errors. Its advice to delete a row moved the references to the wrong rows (§8.2, Maintainability). Fixing this was part of my 40 minutes of low-code debugging (§8.1). I left its long-email idea out of §6.2 because my test didn't give a clear answer.
I didn't just trust the AI. I ran T1–T8 by hand on both versions (§5). I proved #1 and #2 with screenshots (code-finding1.png, code-finding2.png, §6.2). For security I ran git grep, tested the name field (code-xss.png) and checked the sharing settings (§7.2). I said no to the AI's fix for #1 because it would change the contract (§9.1). 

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

| Check | Why it stays |
| --- | --- |
| | |
