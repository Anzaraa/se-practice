// logic.js - core rules only, no DOM.
// R1 capacity 20, R3 one registration per email (case-insensitive),
// R4 accept only if seats <= seats left. Input is validated first (validate.js).

const CAPACITY = 20;

function createEvent() {
  return { capacity: CAPACITY, registrations: [] };
}

function seatsLeft(event) {
  const taken = event.registrations.reduce((sum, r) => sum + r.seats, 0);
  return event.capacity - taken;
}

function register(event, input, validate) {
  const checked = validate(input);
  if (!checked.ok) {
    return { ok: false, message: checked.error };
  }
  const { name, email, seats } = checked.value;

  const duplicate = event.registrations.some(
    (r) => r.email.toLowerCase() === email.toLowerCase()
  );
  if (duplicate) {
    return { ok: false, message: "This email is already registered" };
  }

  const left = seatsLeft(event);
  if (seats > left) {
    return { ok: false, message: "Only " + left + " seats left" };
  }

  event.registrations.push({ name, email, seats });
  return {
    ok: true,
    message:
      "Registered: " + name + ", " + seats + " seat(s). Seats left: " + seatsLeft(event),
  };
}

if (typeof module !== "undefined") {
  module.exports = { CAPACITY, createEvent, seatsLeft, register };
}
