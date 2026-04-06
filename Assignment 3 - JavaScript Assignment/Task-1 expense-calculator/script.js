let expenses = [];

const expenseInput = document.getElementById("expenseInput");
const addBtn = document.getElementById("addBtn");
const totalExpense = document.getElementById("totalExpense");
const expenseList = document.getElementById("expenseList");

// মোট খরচ বের করার ফাংশন
function calculateTotal() {
 const total = expenses.reduce((sum, expense) => sum + expense, 0);
 totalExpense.innerText = total;
}

// খরচের লিস্ট দেখানোর ফাংশন
function displayExpenses() {
 expenseList.innerHTML = "";

 expenses.forEach((expense) => {
   const li = document.createElement("li");
   li.innerText = `${expense} Tk`;
   expenseList.appendChild(li);
 });
}

// Add button click event
addBtn.addEventListener("click", function () {
 const value = expenseInput.value.trim();

 // Validation
 if (value === "" || isNaN(value)) {
   alert("Please enter a valid number!");
   return;
 }

 const amount = Number(value);

 expenses.push(amount);

 calculateTotal();
 displayExpenses();

 expenseInput.value = "";
});
