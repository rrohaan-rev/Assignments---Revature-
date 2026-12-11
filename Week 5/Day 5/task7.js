// Task 7: Fetch with Error Handling  (open task7.html in a browser)

const output = document.getElementById("output");
const input = document.getElementById("postId");

function getPost(id) {
  output.textContent = "Loading...";

  fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
    .then((res) => {
      if (!res.ok) {
        // Put the status code in the error so we can show it
        throw new Error(`Post not found (${res.status})`);
      }
      return res.json();
    })
    .then((post) => {
      output.replaceChildren();
      const h2 = document.createElement("h2");
      h2.textContent = post.title;
      const p = document.createElement("p");
      p.textContent = post.body;
      output.append(h2, p);
      console.log(`Post ${id}:`, post.title);
    })
    .catch((err) => {
      output.replaceChildren();
      const p = document.createElement("p");
      p.className = "error";
      p.textContent = err.message;       // e.g. "Post not found (404)"
      output.appendChild(p);
      console.error(`Post ${id}:`, err.message);
    });
}

document.getElementById("getBtn").addEventListener("click", () => {
  getPost(input.value);
});

/*
  Test results:
    ID 1   -> shows the title "sunt aut facere repellat provident..." and its body
    ID 50  -> shows post 50's title and body
    ID 999 -> "Post not found (404)"

  Why fetch() does not reject on a 404 by itself:
    fetch() only rejects when the request could not be completed at all
    (no internet, DNS failure, CORS block, request aborted).
    A 404 or 500 is still a successful HTTP exchange: the server received
    the request and sent back a proper response, it just says "not found"
    or "error". So fetch() resolves with that Response, and it is up to us
    to check res.ok (true only for status 200-299) and throw an error
    ourselves if we want it treated as a failure.
*/
