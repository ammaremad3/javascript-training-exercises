const loadBtn = document.getElementById("load-btn");
const postsList = document.getElementById("posts-list");

const fetchPosts = () => {
  fetch("https://jsonplaceholder.typicode.com/posts?_limit=5")
    .then((response) => response.json())
    .then((posts) => {
      postsList.innerHTML = posts
        .map((post) => `<li><strong>${post.title}</strong></li>`)
        .join("");
    })
    .catch((error) => console.error("Error:", error));
};

loadBtn.addEventListener("click", fetchPosts);