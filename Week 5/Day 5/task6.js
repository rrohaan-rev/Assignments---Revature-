// Task 6: Fetch GET - User Directory  (open task6.html in a browser)

const USERS_URL = "https://jsonplaceholder.typicode.com/users";
const result = document.getElementById("result");
const loadBtn = document.getElementById("loadBtn");

// Helper: make an element with some text (textContent, not innerHTML,
// so any text from the server is shown as plain text and can't inject HTML)
function makeEl(tag, text, className) {
  const el = document.createElement(tag);
  el.textContent = text;
  if (className) el.className = className;
  return el;
}

function loadUsers() {
  // Clear old results and show a loading message
  result.replaceChildren(makeEl("p", "Loading..."));
  loadBtn.disabled = true;

  fetch(USERS_URL)
    .then((response) => {
      // fetch only rejects on network failure, so check the status ourselves
      if (!response.ok) {
        throw new Error(`HTTP error ${response.status}`);
      }
      return response.json();              // body text -> JS array
    })
    .then((users) => {
      result.replaceChildren();            // remove "Loading..."
      users.forEach((user) => {
        const card = makeEl("div", "", "card");
        card.appendChild(makeEl("h3", user.name));
        card.appendChild(makeEl("p", `Email: ${user.email}`));
        card.appendChild(makeEl("p", `City: ${user.address.city}`));
        result.appendChild(card);
      });
      console.log(`Loaded ${users.length} users`);
    })
    .catch((err) => {
      result.replaceChildren(makeEl("p", `Could not load users: ${err.message}`, "error"));
      console.error(err);
    })
    .finally(() => {
      loadBtn.disabled = false;
    });
}

loadBtn.addEventListener("click", loadUsers);
