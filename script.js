<script>
  const BUDGET = 10000;
  let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let pieChart, barChart;
const username = document.getElementById("username");
const password = document.getElementById("password");
const loginPage = document.getElementById("loginPage");
const appPage = document.getElementById("appPage");
const tableBody = document.getElementById("tableBody");
const totalExpense = document.getElementById("totalExpense");
const suggestions = document.getElementById("suggestions");
const loan = document.getElementById("loan");
const rate = document.getElementById("rate");
const tenure = document.getElementById("tenure");
const emiResult = document.getElementById("emiResult");

function login() {
  if (username.value === "admin" && password.value === "1234") {
    localStorage.setItem("loggedIn", "true");
    loginPage.classList.add("d-none");
    appPage.classList.remove("d-none");
    render();
  } else alert("Invalid Login");
}

function logout() {
  localStorage.clear();
  location.reload();
}
if (localStorage.getItem("loggedIn")) {
  loginPage.classList.add("d-none");
  appPage.classList.remove("d-none");
}

function scrollToSection(id, el) {
  document.querySelectorAll('.sidebar a').forEach(a => a.classList.remove('active'));
  if (el) el.classList.add('active');
  document.getElementById(id).scrollIntoView({behavior: "smooth" });
}

  function render() {
    let total = 0;
    let categorySum = { };
    let rows = "";

    expenses.forEach(e => {
      total += Number(e.amount);
      categorySum[e.cat] = (categorySum[e.cat] || 0) + Number(e.amount);
    });

  let profit = (((BUDGET - total) / BUDGET) * 100).toFixed(2);
  let profitClass = profit >= 0 ? "profit-positive" : "profit-negative";

  expenses.forEach((e, i) => {
    rows += `
      <tr>
        <td>₹${e.amount}</td>
        <td>${e.date}</td>
        <td>${e.cat}</td>
        <td>${e.desc}</td>
        <td><span class="${profitClass}">${profit}%</span></td>
        <td><button class="btn btn-sm btn-danger" onclick="deleteExpense(${i})">🗑</button></td>
      </tr>`;
  });

  tableBody.innerHTML = rows;
  totalExpense.innerText = total;

  let maxCategory = Object.keys(categorySum).reduce((a,b)=>categorySum[a]>categorySum[b]?a:b,"");
  suggestions.innerHTML =
    profit < 0
      ? `<div class="suggestion">⚠️ Overspending detected.</div>`
      : `<div class="suggestion success-msg">✅ Spending under control.</div>` +
      (maxCategory ? `<div class="suggestion">💡 Highest spending: <b>${maxCategory}</b></div>` : "");

  if (pieChart) pieChart.destroy();
  pieChart = new Chart(document.getElementById("pieChart"), {
    type: 'doughnut',
    data: {
      labels: Object.keys(categorySum),
      datasets: [{
        data: Object.values(categorySum),
        backgroundColor: ['#4f46e5','#22c55e','#f97316','#ef4444','#06b6d4'],
        borderWidth: 0,
        hoverOffset: 12
      }]
    },
    options: {
      cutout: '65%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: {usePointStyle: true }
        }
      }
    }
  });

  if (barChart) barChart.destroy();
  barChart = new Chart(document.getElementById("barChart"), {
    type: 'bar',
    data: {
      labels: expenses.map(e => e.date),
      datasets: [{
        data: expenses.map(e => e.amount),
        backgroundColor: '#667eea'
      }]
    },
    options: {plugins: {legend: {display: false } } }
  });
}

function addExpense() {
  if (!amount.value || !date.value || !cat.value || !desc.value)
    return alert("Fill all fields");
  expenses.push({amount: amount.value, date: date.value, cat: cat.value, desc: desc.value });
  localStorage.setItem("expenses", JSON.stringify(expenses));
  render();
  amount.value = date.value = cat.value = desc.value = "";
}
function deleteExpense(i) {
  expenses.splice(i, 1);
  localStorage.setItem("expenses", JSON.stringify(expenses));
  render();
}


function calculateEMI(){
  let P=loan.value;
  let R=(rate.value/12)/100;
  let N=tenure.value;
  if(!P||!R||!N) return alert("Fill all EMI fields");
  let EMI=(P*R*Math.pow(1+R,N))/(Math.pow(1+R,N)-1);
  emiResult.classList.remove("d-none");
  emiResult.innerHTML=`Monthly EMI: ₹${EMI.toFixed(2)}`;
}

  render();
</script>