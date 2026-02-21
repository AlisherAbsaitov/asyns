// CallBack Hall qismi

setTimeout(() => {
  console.log("Loading users...");

  setTimeout(() => {
    console.log("Loading posts...");

    setTimeout(() => {
      console.log("Done!");
    }, 1000);
  }, 1000);
}, 1000);

// Promise Chaining

fetch("https://jsonplaceholder.typicode.com/users")
  .then((res) => res.json())
  .then((users) => {
    const firstUserId = users[0].id;

    return fetch(
      `https://jsonplaceholder.typicode.com/posts?userId=${firstUserId}`
    );
  })
  .then((res) => res.json())
  .then((posts) => {
    posts.slice(0, 5).forEach((post) => {
      console.log(post.title);
    });
  })
  .catch((err) => {
    console.log("Error:", err);
  });

//   Promise.all qismi

Promise.all([
  fetch("https://jsonplaceholder.typicode.com/users").then((res) => res.json()),

  fetch("https://jsonplaceholder.typicode.com/posts").then((res) => res.json()),

  fetch("https://jsonplaceholder.typicode.com/comments").then((res) =>
    res.json()
  ),
])
  .then(([users, posts, comments]) => {
    console.log("Users:", users.length);
    console.log("Posts:", posts.length);
    console.log("Comments:", comments.length);
  })
  .catch((err) => {
    console.log("Error:", err);
  });
