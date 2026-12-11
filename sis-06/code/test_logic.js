// test_logic.js - T1-T8 from the report run against logic.js and validate.js.
// Run: node code/test_logic.js
const assert = require("assert");
const { createEvent, seatsLeft, register } = require("./logic.js");
const { validateRequest } = require("./validate.js");

function reg(ev, name, email, seats) {
  return register(ev, { name, email, seats }, validateRequest);
}
function fill18(ev) {
  [4, 4, 4, 4, 2].forEach((s, i) => {
    const r = reg(ev, "Test Student " + (10 + i), "student" + (10 + i) + "@example.com", String(s));
    assert.strictEqual(r.ok, true);
  });
}
const tests = {
  T1() {
    const ev = createEvent();
    const r = reg(ev, "Test Student 1", "student1@example.com", "2");
    assert.strictEqual(r.message, "Registered: Test Student 1, 2 seat(s). Seats left: 18");
    assert.strictEqual(ev.registrations.length, 1);
  },
  T2() {
    const ev = createEvent();
    assert.strictEqual(reg(ev, "Test Student 2", "student2@example.com", "1").message,
      "Registered: Test Student 2, 1 seat(s). Seats left: 19");
    assert.strictEqual(reg(ev, "Test Student 3", "student3@example.com", "4").message,
      "Registered: Test Student 3, 4 seat(s). Seats left: 15");
  },
  T3() {
    const ev = createEvent();
    ["0", "5"].forEach((s) =>
      assert.strictEqual(reg(ev, "Test Student 4", "student4@example.com", s).message, "Choose 1 to 4 seats"));
    assert.strictEqual(ev.registrations.length, 0);
  },
  T4() {
    const ev = createEvent();
    assert.strictEqual(reg(ev, "Test Student 5", "student5@example.com", "abc").message, "Choose 1 to 4 seats");
    assert.strictEqual(reg(ev, "", "student5@example.com", "1").message, "Enter a name (2-40 characters)");
    assert.strictEqual(reg(ev, "Test Student 5", "student2example.com", "1").message, "Enter a valid email");
    assert.strictEqual(ev.registrations.length, 0);
  },
  T5() {
    const ev = createEvent();
    reg(ev, "Test Student 1", "student1@example.com", "2");
    assert.strictEqual(reg(ev, "Test Student 1", "student1@example.com", "1").message, "This email is already registered");
    assert.strictEqual(ev.registrations.length, 1);
  },
  T6() {
    const ev = createEvent();
    reg(ev, "Test Student 1", "student1@example.com", "2");
    assert.strictEqual(reg(ev, "Test Student 1", "STUDENT1@EXAMPLE.COM", "1").message, "This email is already registered");
    assert.strictEqual(ev.registrations.length, 1);
  },
  T7() {
    const ev = createEvent();
    fill18(ev);
    assert.strictEqual(reg(ev, "Test Student 8", "student8@example.com", "3").message, "Only 2 seats left");
    assert.strictEqual(ev.registrations.length, 5);
    assert.strictEqual(seatsLeft(ev), 2);
  },
  T8() {
    const ev = createEvent();
    fill18(ev);
    assert.strictEqual(reg(ev, "Test Student 9", "student9@example.com", "2").message,
      "Registered: Test Student 9, 2 seat(s). Seats left: 0");
  },
};
let failed = 0;
for (const [id, fn] of Object.entries(tests)) {
  try { fn(); console.log(id + " PASS"); }
  catch (e) { failed++; console.log(id + " FAIL - " + e.message); }
}
process.exit(failed ? 1 : 0);