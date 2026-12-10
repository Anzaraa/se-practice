// validate.js - input validation only.
// Checks name, email and seats against the contract (report section 2.3).
// Returns { ok: true, value } with cleaned values, or { ok: false, error }.

function validateRequest(input) {
  const name = String(input.name ?? "").trim();
  const email = String(input.email ?? "").trim();
  const seatsText = String(input.seats ?? "").trim();

  if (name.length < 2 || name.length > 40) {
    return { ok: false, error: "Enter a name (2-40 characters)" };
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    return { ok: false, error: "Enter a valid email" };
  }

  if (!/^\d+$/.test(seatsText)) {
    return { ok: false, error: "Choose 1 to 4 seats" };
  }
  const seats = Number(seatsText);
  if (seats < 1 || seats > 4) {
    return { ok: false, error: "Choose 1 to 4 seats" };
  }

  return { ok: true, value: { name, email, seats } };
}

if (typeof module !== "undefined") {
  module.exports = { validateRequest };
}
