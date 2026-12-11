# EventSeat - code-based version

Register for a campus event with 1-4 seats (capacity 20). Plain HTML and JavaScript,
no framework, no third-party dependencies, nothing to install (Node.js is needed only for the tests).

| File | Part |
| --- | --- |
| `validate.js` | input validation (`validateRequest`) |
| `logic.js` | core rules: capacity, duplicate email, seats left (`register`) |
| `output.js` | user-facing output: message and list (`showMessage`, `showList`) |
| `index.html` | the page that connects the three parts |
| `test_logic.js` | automated tests: T1-T8 from the report, run with Node (`node test_logic.js`) |

## Run

From the `sis-06/code` folder, in Git Bash on Windows:

```bash
start index.html
```

Or serve it locally and open http://localhost:8000 in the browser:

```bash
python -m http.server 8000
```

The list is kept in memory: reloading the page starts again with 20 free seats.
All test data is fictional (`student1@example.com`, ...).

## Test

From the `sis-06/code` folder, run `node test_logic.js`. It prints `T1 PASS` ... `T8 PASS` and exits with code 1 if any case fails.