const postForm = document.getElementById("post-form");
const responseBox = document.getElementById("response-box");

postForm.addEventListener("submit", async (e) => {
  e.preventDefault(); 

  const formData = new FormData(postForm);

  try {
    // 2. إرسال البيانات للسيرفر بطريقة POST
    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      body: formData
    });

    const result = await response.json();

    // 3. عرض رد السيرفر على الصفحة
    responseBox.innerHTML = `
      <p style="color: green;">Saved successfully! Server assigned ID: <strong>${result.id}</strong></p>
    `;
    postForm.reset();
  } catch (error) {
    responseBox.innerHTML = `<p style="color: red;">Error: ${error.message}</p>`;
  }
});