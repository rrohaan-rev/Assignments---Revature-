// Task 9: Rewrite Task 7 with async / await  (open task9.html in a browser)

const output = document.getElementById("output");
const loading = document.getElementById("loading");
const input = document.getElementById("postId");
const list = document.getElementById("list");

// Same job as getPost() in Task 7, written with async/await
async function getPostAsync(id) {
  loading.hidden = false;               // show "Loading..."
  output.replaceChildren();

  try {
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
    if (!res.ok) {
      throw new Error(`Post not found (${res.status})`);
    }
    const post = await res.json();

    const h2 = document.createElement("h2");
    h2.textContent = post.title;
    const p = document.createElement("p");
    p.textContent = post.body;
    output.append(h2, p);
    console.log(`Post ${id}:`, post.title);
  } catch (err) {
    const p = document.createElement("p");
    p.className = "error";
    p.textContent = err.message;        // "Post not found (404)" for ID 999
    output.appendChild(p);
    console.error(`Post ${id}:`, err.message);
  } finally {
    loading.hidden = true;              // always hide "Loading...", success or failure
  }
}

// Loads posts 1, 2 and 3 ONE AFTER ANOTHER.
// The await inside for...of pauses the loop until each post arrives.
async function loadPostsInOrder() {
  list.replaceChildren();
  for (const id of [1, 2, 3]) {
    try {
      const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const post = await res.json();

      console.log(`Post ${id}: ${post.title}`);
      const li = document.createElement("li");
      li.textContent = post.title;
      list.appendChild(li);             // appears as soon as it arrives
    } catch (err) {
      console.error(`Post ${id} failed:`, err.message);
    }
  }
  console.log("All three posts loaded");
}

document.getElementById("getBtn").addEventListener("click", () => getPostAsync(input.value));
document.getElementById("seqBtn").addEventListener("click", loadPostsInOrder);
