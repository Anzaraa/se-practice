// output.js - user-facing output only.
// Shows the message and the list. Uses textContent, never innerHTML,
// so text typed by the user is shown as text and not run as HTML.

function showMessage(element, result) {
  element.textContent = result.message;
  element.className = result.ok ? "msg ok" : "msg error";
}

function showList(tableBody, counter, event, seatsLeft) {
  tableBody.replaceChildren();
  event.registrations.forEach((r, i) => {
    const row = document.createElement("tr");
    [String(i + 1), r.name, r.email, String(r.seats)].forEach((text) => {
      const cell = document.createElement("td");
      cell.textContent = text;
      row.appendChild(cell);
    });
    tableBody.appendChild(row);
  });
  counter.textContent = "Seats left: " + seatsLeft(event) + " of " + event.capacity;
}
