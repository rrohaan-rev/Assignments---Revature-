// Task 10: Parallel Requests with Promise.all - User Dashboard
// (open task10.html in a browser)

const BASE = "https://jsonplaceholder.typicode.com";
const dashboard = document.getElementById("dashboard");
const input = document.getElementById("userId");

// Small helper: fetch a URL, check res.ok, return the parsed JSON
async function getJSON(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Request failed (${res.status}): ${url}`);
  return res.json();
}

// Helper to add a line of text to the dashboard
function addLine(tag, text, className) {
  const el = document.createElement(tag);
  el.textContent = text;
  if (className) el.className = className;
  dashboard.appendChild(el);
  return el;
}

async function showDashboard(id) {
  dashboard.replaceChildren();
  addLine("p", "Loading...");

  try {
    // All three requests start at the same time.
    // Promise.all waits for all of them, and rejects if ANY one fails.
    const [user, posts, todos] = await Promise.all([
      getJSON(`${BASE}/users/${id}`),
      getJSON(`${BASE}/posts?userId=${id}`),
      getJSON(`${BASE}/todos?userId=${id}`)
    ]);

    dashboard.replaceChildren();

    // User name and company
    addLine("h2", user.name);
    addLine("p", `Company: ${user.company.name}`);

    // Posts: count + first three titles
    addLine("h3", `Posts: ${posts.length}`);
    const ul = addLine("ul", "");
    posts.slice(0, 3).forEach((post) => {
      const li = document.createElement("li");
      li.textContent = post.title;
      ul.appendChild(li);
    });

    // Todos: "X of Y completed" using filter()
    const done = todos.filter((t) => t.completed).length;
    addLine("h3", "Todos");
    addLine("p", `${done} of ${todos.length} completed`);
  } catch (err) {
    dashboard.replaceChildren();
    addLine("p", `Could not load dashboard: ${err.message}`, "error");
    console.error(err);
  }
}

// Timing comparison: Promise.all vs three sequential awaits
async function compareTiming(id) {
  const urls = [
    `${BASE}/users/${id}`,
    `${BASE}/posts?userId=${id}`,
    `${BASE}/todos?userId=${id}`
  ];

  try {
    console.time("Promise.all (parallel)");
    await Promise.all(urls.map(getJSON));
    console.timeEnd("Promise.all (parallel)");

    console.time("Sequential awaits");
    await getJSON(urls[0]);
    await getJSON(urls[1]);
    await getJSON(urls[2]);
    console.timeEnd("Sequential awaits");
  } catch (err) {
    console.error("Timing test failed:", err.message);
  }
}

document.getElementById("showBtn").addEventListener("click", () => {
  const id = Number(input.value);
  if (id < 1 || id > 10) {
    dashboard.replaceChildren();
    addLine("p", "Please enter a user ID from 1 to 10.", "error");
    return;
  }
  showDashboard(id);
});

document.getElementById("compareBtn").addEventListener("click", () => {
  compareTiming(Number(input.value) || 1);
});

/*
  Timing result (example run, user 1):
    Promise.all (parallel): ~150 ms
    Sequential awaits:      ~400 ms

  Promise.all is faster because the three requests are sent at the same
  time, so the total wait is roughly the time of the SLOWEST request.
  With three awaits in a row, each request only starts after the previous
  one finishes, so the total is roughly the SUM of all three.
  (Exact numbers vary with your network and browser cache; run each a
  couple of times and note your own numbers here.)
*/
