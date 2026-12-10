# EventSeat - code-based version

Register for a campus event with 1-4 seats (capacity 20). Plain HTML and JavaScript,
no framework, no third-party dependencies, nothing to install.

| File | Part |
| --- | --- |
| `validate.js` | input validation (`validateRequest`) |
| `logic.js` | core rules: capacity, duplicate email, seats left (`register`) |
| `output.js` | user-facing output: message and list (`showMessage`, `showList`) |
| `index.html` | the page that connects the three parts |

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
