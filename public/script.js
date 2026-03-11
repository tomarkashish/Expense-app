const form = document.getElementById("expenseForm");
const table = document.getElementById("expenseTable");

// add expense
form.addEventListener("submit", async (e)=>{
e.preventDefault();

const expense = {
amount: document.getElementById("amount").value,
description: document.getElementById("description").value,
category: document.getElementById("category").value
};

await fetch("/expense/add",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(expense)
});

loadExpenses();

});
// fetch expenses
async function loadExpenses(){

const res = await fetch("/expense/all");
const data = await res.json();
table.innerHTML="";
data.forEach(exp=>{

const row = document.createElement("tr");

row.innerHTML = `
<td>${exp.amount}</td>
<td>${exp.description}</td>
<td>${exp.category}</td>
<td>
<button onclick="deleteExpense('${exp._id}')">Delete</button>
</td>
`;
table.appendChild(row);
});
}
loadExpenses();

// delete expense
async function deleteExpense(id){
await fetch(`/expense/delete/${id}`,{
method:"DELETE"
});
loadExpenses();
}