const validBtn = document.getElementById("valid-btn");
const errorBtn = document.getElementById("error-btn");
const statusBox = document.getElementById("status-box");

const fetchDataSafely = async (url) => {
  statusBox.textContent = "Loading...";

  try {
    const response = await fetch(url);

    // فحص حالة الرد يدوياً لأن fetch لا ترمي خطأ عند 404 أو 500
    if (!response.ok) {
      throw new Error(`Server responded with status ${response.status}`);
    }

    const data = await response.json();
    statusBox.innerHTML = `<p style="color: green;"><strong>Success:</strong> ${data.title}</p>`;
  } catch (error) {
    // عرض رسالة الخطأ على صفحة الويب
    statusBox.innerHTML = `<p style="color: red;"><strong>Error:</strong> ${error.message}</p>`;
  }
};

validBtn.addEventListener("click", () =>
  fetchDataSafely("https://jsonplaceholder.typicode.com/posts/1")
);

errorBtn.addEventListener("click", () =>
  fetchDataSafely("https://jsonplaceholder.typicode.com/wrong-endpoint")
);