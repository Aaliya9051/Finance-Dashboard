let transactions = [
  { name: "Salary", amount: 4000, type: "income" },
  { name: "Shopping", amount: 2000, type: "expense" },
  { name: "Freelance", amount: 1500, type: "income" },
  { name: "Food", amount: 400, type: "expense" }
];

updateUI();


function updateUI() {
  let balance = 0, income = 0, expense = 0;

  let list = document.getElementById("list");
  list.innerHTML = "";

 transactions.forEach((t, index) => {
  let li = document.createElement("li");

  li.innerHTML = `
    <strong>${t.name}</strong> - ₹${t.amount} 
    <span style="color:${t.type === "income" ? "green" : "red"}">
      (${t.type})
    </span> 
    [${t.category || "General"}]
  `;

  let btn = document.createElement("button");
  btn.innerText = "Delete";

  btn.onclick = () => {
    transactions.splice(index, 1);
    updateUI();
  };

  li.appendChild(btn);
  list.appendChild(li);
});

  balance = income - expense;

  document.getElementById("balance").innerText = balance;
  document.getElementById("income").innerText = income;
  document.getElementById("expense").innerText = expense;
}



function addTransaction() {
  let name = document.getElementById("name").value;
  let amount = document.getElementById("amount").value;
  let category = document.getElementById("category").value;
  let type = document.getElementById("type").value;

  if (name === "" || amount === "") {
    alert("Enter all details");
    return;
  }

  transactions.push({
    name: name,
    amount: Number(amount),
    type: type,
    category: category
  });

  updateUI();

  document.getElementById("name").value = "";
  document.getElementById("amount").value = "";
  document.getElementById("category").value = "";
}

function searchTransaction() {
  let search = document.getElementById("search").value.toLowerCase();
  let items = document.querySelectorAll("li");

  items.forEach(item => {
    item.style.display = item.innerText.toLowerCase().includes(search) ? "" : "none";
  });
}

// Role change
document.getElementById("role").addEventListener("change", function () {
  let role = this.value;
  let panel = document.getElementById("adminPanel");

  if (role === "admin") {
    panel.classList.remove("hidden");
  } else {
    panel.classList.add("hidden");
  }
});