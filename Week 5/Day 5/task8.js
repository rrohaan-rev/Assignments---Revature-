// Task 8: Fetch POST - Create a Post
// Run with: node task8.js   (Node 18+ has fetch built in)
// or paste into the browser console.

const newPost = {
  title: "My first post",
  body: "Learning how to send JSON with fetch and POST.",
  userId: 1
};

fetch("https://jsonplaceholder.typicode.com/posts", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"   // tells the server the body is JSON
  },
  body: JSON.stringify(newPost)          // JS object -> JSON string
})
  .then((res) => {
    console.log("Status:", res.status);  // 201
    if (!res.ok) {
      throw new Error(`HTTP error ${res.status}`);
    }
    return res.json();
  })
  .then((data) => {
    console.log("Server returned:", data);
    console.log("New post id:", data.id); // 101
  })
  .catch((err) => console.error("Request failed:", err.message));

/*
  Status 201 = "Created".
  It is a success code (2xx) that specifically means the server received
  the data and created a new resource. This is the normal response to a
  successful POST. (200 means plain "OK", e.g. for a GET.)

  The server sends back our data plus the id it assigned (101).
  Note: JSONPlaceholder is a fake API, so the post is not really saved;
  fetching /posts/101 afterwards will return 404.
*/
