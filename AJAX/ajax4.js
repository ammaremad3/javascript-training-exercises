const loadChartBtn = document.getElementById("load-chart-btn");
const ctx = document.getElementById("myChart");
let chartInstance = null; 

const fetchAndRenderChart = async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/users?_limit=5");
  const users = await response.json();

  
  const labels = users.map((user) => user.name);
  const values = users.map((user) => user.address.geo.lat * -1); 

  if (chartInstance) {
    chartInstance.data.labels = labels;
    chartInstance.data.datasets[0].data = values;
    chartInstance.update();
    return;
  }

  chartInstance = new Chart(ctx, {
    type: "bar", 
    data: {
      labels: labels,
      datasets: [{
        label: "User Latitude Metric",
        data: values,
        backgroundColor: "rgba(54, 162, 235, 0.6)",
        borderColor: "rgba(54, 162, 235, 1)",
        borderWidth: 1
      }]
    }
  });
};

loadChartBtn.addEventListener("click", fetchAndRenderChart);