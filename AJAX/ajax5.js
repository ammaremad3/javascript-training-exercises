const calcBtn = document.getElementById("calc-btn");
const resultBox = document.getElementById("result-box");

const fetchAndCalculate = async () => {
  resultBox.textContent = "Calculating...";

  try {
    // 1. جلب 5 منتجات بأسعارها من السيرفر
    const response = await fetch("https://fakestoreapi.com/products?limit=5");
    const products = await response.json();

    // 2. استخراج مصفوفة الأسعار فقط
    const prices = products.map((product) => product.price);

    // 3. إجراء الحسابات باستخدام مكتبة Math.js
    const total = math.round(math.sum(prices), 2);
    const average = math.round(math.mean(prices), 2);
    const maxPrice = math.max(prices);

    // 4. عرض النتائج على الصفحة
    resultBox.innerHTML = `
      <h3>Price Analysis (${prices.length} Products):</h3>
      <p><strong>Prices:</strong> ${prices.join("$, ")}$</p>
      <p><strong>Total Sum:</strong> $${total}</p>
      <p><strong>Average Price:</strong> $${average}</p>
      <p><strong>Highest Price:</strong> $${maxPrice}</p>
    `;
  } catch (error) {
    resultBox.innerHTML = `<p style="color: red;">Error: ${error.message}</p>`;
  }
};

calcBtn.addEventListener("click", fetchAndCalculate);