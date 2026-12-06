const loadUserBtn = document.getElementById("load-user-btn");
const userCard = document.getElementById("user-card");

const getUserData = async () => {
  userCard.textContent = "Loading...";

  // 1. انتظار وصول الاستجابة من السيرفر
  const response = await fetch("https://jsonplaceholder.typicode.com/users/1");

  // 2. انتظار تحويل الاستجابة إلى كائن JSON
  const user = await response.json();

  // 3. عرض البيانات على الصفحة بعد اكتمال الجلب
  userCard.innerHTML = `
    <h3>${user.name}</h3>
    <p><strong>Email:</strong> ${user.email}</p>
    <p><strong>Company:</strong> ${user.company.name}</p>
  `;
};

loadUserBtn.addEventListener("click", getUserData);