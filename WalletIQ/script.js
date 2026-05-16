/*let balance = 0;
let useful = 0;
let waste = 0;

function setBalance(){
    balance = Number(document.getElementById("balanceInput").value);

    document.getElementById("balanceDisplay").innerText = "₹" + balance;

    updateSavings();
}

function addExpense(){

    let name = document.getElementById("expenseName").value;

    let amount = Number(document.getElementById("expenseAmount").value);

    let type = document.getElementById("expenseType").value;

    if(type === "useful"){
        useful += amount;
    }
    else{
        waste += amount;
    }

    document.getElementById("usefulTotal").innerText = useful;

    document.getElementById("wasteTotal").innerText = waste;

    let li = document.createElement("li");

    li.innerText = `${name} - ₹${amount} (${type})`;

    document.getElementById("expenseList").appendChild(li);

    updateSavings();
}

function updateSavings(){

    let savings = balance * 0.25;

    document.getElementById("savings").innerText = savings;
}
*/






let balance = localStorage.getItem("balance") || 0;

let useful = localStorage.getItem("useful") || 0;

let waste = localStorage.getItem("waste") || 0;

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];


/* DISPLAY SAVED DATA WHEN PAGE LOADS */

document.getElementById("balanceDisplay").innerText = "₹" + balance;

document.getElementById("wasteTotal").innerText = waste;

updateSavings();
updateRemaining();
updateMonthlyAnalysis();

displayExpenses();



/* SAVE BALANCE */

function setBalance(){

    balance = Number(document.getElementById("balanceInput").value);

    localStorage.setItem("balance", balance);

    document.getElementById("balanceDisplay").innerText = "₹" + balance;

    updateSavings();
    updateRemaining();
}



/* ADD EXPENSE */

function addExpense(){

    let name = document.getElementById("expenseName").value;

    let amount = Number(document.getElementById("expenseAmount").value);

    let type = document.getElementById("expenseType").value;


    let date = new Date();
    let expense = {
        name: name,
        amount: amount,
        type: type,
        date: date.toLocaleDateString()
    };


    expenses.push(expense);

    localStorage.setItem("expenses", JSON.stringify(expenses));


    if(type === "useful"){
        useful = Number(useful) + amount;
        localStorage.setItem("useful", useful);
    }
    else{
        waste = Number(waste) + amount;
        localStorage.setItem("waste", waste);
    }


    document.getElementById("wasteTotal").innerText = waste;


    displayExpenses();

    updateSavings();
    updateRemaining();
    updateMonthlyAnalysis();
}



/* DISPLAY EXPENSES */

function displayExpenses(){

    let list = document.getElementById("expenseList");

    list.innerHTML = "";

    expenses.forEach((expense, index) => {

        let li = document.createElement("li");

        li.innerHTML = `
        ${expense.name} - ₹${expense.amount} (${expense.type})
        <br>
        <small>${expense.date}</small>

        <button onclick="deleteExpense(${index})">
            Delete
        </button>
        `;

        list.appendChild(li);
    });
}

/* DELETE EXPENSE */

function deleteExpense(index){

    let expense = expenses[index];

    
    if(expense.type === "useful"){
        useful = Number(useful) - expense.amount;

        localStorage.setItem("useful", useful);
    }
    else{
        waste = Number(waste) - expense.amount;

        localStorage.setItem("waste", waste);
    }


    expenses.splice(index, 1);


    localStorage.setItem(
        "expenses",
        JSON.stringify(expenses)
    );


    document.getElementById("wasteTotal").innerText =
    waste;


    displayExpenses();

    updateRemaining();
}


/* UPDATE SAVINGS */

function updateSavings(){
    

    let savings = balance * 0.25;

    document.getElementById("savings").innerText = savings;
}

function updateRemaining(){

    let totalSpent =
    Number(useful) + Number(waste);

    let remaining =
    Number(balance) - totalSpent;

    document.getElementById("remaining").innerText =
    remaining;
}

function updateMonthlyAnalysis(){

    let currentDate = new Date();

    let currentMonth =
    currentDate.getMonth();

    let currentYear =
    currentDate.getFullYear();

    let monthlySpent = 0;

    let monthlyWaste = 0;


    expenses.forEach(expense => {

        let expenseDate =
        new Date(expense.date);

        let expenseMonth =
        expenseDate.getMonth();

        let expenseYear =
        expenseDate.getFullYear();


        if(
            expenseMonth === currentMonth &&
            expenseYear === currentYear
        ){

            monthlySpent += expense.amount;

            if(expense.type === "waste"){

                monthlyWaste += expense.amount;

            }

        }

    });


    document.getElementById(
        "monthlySpent"
    ).innerText = monthlySpent;


    document.getElementById(
        "monthlyWaste"
    ).innerText = monthlyWaste;

}


let menuBtn =
document.getElementById("menuBtn");

let menu =
document.getElementById("menu");


menuBtn.addEventListener("click", () => {

    if(menu.style.display === "block"){

        menu.style.display = "none";

    }

    else{

        menu.style.display = "block";

    }

});