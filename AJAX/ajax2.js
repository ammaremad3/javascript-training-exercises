const updateBtn = document.getElementById("update-btn");
const contentBox = document.getElementById("content-box");

const updateContentWithXHR = () => {
  const xhr = new XMLHttpRequest();

  xhr.open("GET", "https://jsonplaceholder.typicode.com/posts/1", true);

  xhr.onload = () => {
    if (xhr.status === 200) {
      const data = JSON.parse(xhr.responseText);
      contentBox.innerHTML = `
        <h3>${data.title}</h3>
        <p>${data.body}</p>
      `;
    } else {
      contentBox.textContent = `Error: ${xhr.status}`;
    }
  };

  xhr.send();
};

updateBtn.addEventListener("click", updateContentWithXHR);