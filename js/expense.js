// ==========================================
// ExpenseFlow Expense Manager
// ==========================================


// ------------------------------------------
// LOAD DATA
// ------------------------------------------

let expenses =

JSON.parse(localStorage.getItem("expenses")) || [];

let financeData =

JSON.parse(localStorage.getItem("financeData")) || {

    openingBalance:0,

    income:0,

    expense:0,

    balance:0,

    saving:0

};

let currentCurrency =

localStorage.getItem("currency") || "₹";


// ------------------------------------------
// FORM ELEMENTS
// ------------------------------------------

const expenseName =

document.getElementById("expenseName");

const expenseAmount =

document.getElementById("expenseAmount");

const expenseCategory =

document.getElementById("expenseCategory");

const paymentMethod =

document.getElementById("paymentMethod");

const expenseDate =

document.getElementById("expenseDate");

const expenseNote =

document.getElementById("expenseNote");

const saveExpense =

document.getElementById("saveExpense");

const searchExpense =

document.getElementById("searchExpense");

const tableBody =

document.getElementById("expenseTableBody");

let editIndex = -1;
// ------------------------------------------
// RENDER EXPENSE TABLE
// ------------------------------------------

function renderExpenses(list = expenses){

    tableBody.innerHTML = "";

    if(list.length === 0){

        tableBody.innerHTML =

        `
        <tr>

            <td colspan="6"
            style="text-align:center;padding:30px;color:#94A3B8;">

            No expenses added yet.

            </td>

        </tr>
        `;

        return;

    }

    list.forEach((expense,index)=>{

        tableBody.innerHTML +=

        `
        <tr>

            <td>${expense.category}</td>

            <td>${expense.name}</td>

            <td>${currentCurrency}${Number(expense.amount).toLocaleString()}</td>

            <td>${expense.date}</td>

            <td>${expense.payment}</td>

            <td>

                <button
                class="editBtn"
                onclick="editExpense(${index})">

                <i class="fa-solid fa-pen"></i>

                </button>

                <button
                class="deleteBtn"
                onclick="deleteExpense(${index})">

                <i class="fa-solid fa-trash"></i>

                </button>

            </td>

        </tr>

        `;

    });

}

renderExpenses();


// ------------------------------------------
// UPDATE FINANCE DATA
// ------------------------------------------

function updateFinance(){

    let totalExpense = 0;

    expenses.forEach(exp=>{

        totalExpense += Number(exp.amount);

    });

    financeData.expense = totalExpense;

    financeData.balance =

        financeData.openingBalance -

        totalExpense;

    financeData.saving =

        financeData.balance;

    localStorage.setItem(

        "financeData",

        JSON.stringify(financeData)

    );

}
// ------------------------------------------
// SAVE EXPENSE
// ------------------------------------------

saveExpense.addEventListener("click", function () {

    if (

        expenseName.value.trim() === "" ||

        expenseAmount.value.trim() === "" ||

        expenseDate.value === ""

    ) {

        alert("Please fill all required fields.");

        return;

    }

    const newExpense = {

        name: expenseName.value.trim(),

        amount: Number(expenseAmount.value),

        category: expenseCategory.value,

        payment: paymentMethod.value,

        date: expenseDate.value,

        note: expenseNote.value.trim()

    };

    if (editIndex === -1) {

        expenses.push(newExpense);

    }

    else {

        expenses[editIndex] = newExpense;

        editIndex = -1;

        saveExpense.innerHTML = "Add Expense";

    }

    localStorage.setItem(

        "expenses",

        JSON.stringify(expenses)

    );

    updateFinance();

    renderExpenses();

    clearForm();

    alert("Expense saved successfully.");

});
// ------------------------------------------
// EDIT EXPENSE
// ------------------------------------------

function editExpense(index){

    const expense = expenses[index];

    expenseName.value =
    expense.name;

    expenseAmount.value =
    expense.amount;

    expenseCategory.value =
    expense.category;

    paymentMethod.value =
    expense.payment;

    expenseDate.value =
    expense.date;

    expenseNote.value =
    expense.note || "";

    editIndex = index;

    saveExpense.innerHTML =
    '<i class="fa-solid fa-floppy-disk"></i> Update Expense';

    expenseName.focus();

}
// ------------------------------------------
// DELETE EXPENSE
// ------------------------------------------

function deleteExpense(index){

    const confirmDelete = confirm(

        "Are you sure you want to delete this expense?"

    );

    if(!confirmDelete){

        return;

    }

    expenses.splice(index,1);

    localStorage.setItem(

        "expenses",

        JSON.stringify(expenses)

    );

    updateFinance();

    renderExpenses();

    alert("Expense deleted successfully.");

}
// ------------------------------------------
// SEARCH EXPENSE
// ------------------------------------------

searchExpense.addEventListener("keyup", function () {

    const keyword =

    searchExpense.value.toLowerCase().trim();

    const filteredExpenses =

    expenses.filter(expense =>

        expense.name.toLowerCase().includes(keyword) ||

        expense.category.toLowerCase().includes(keyword) ||

        expense.payment.toLowerCase().includes(keyword)

    );

    renderExpenses(filteredExpenses);

});


// ------------------------------------------
// CLEAR FORM
// ------------------------------------------

function clearForm(){

    expenseName.value = "";

    expenseAmount.value = "";

    expenseCategory.selectedIndex = 0;

    paymentMethod.selectedIndex = 0;

    expenseDate.value = "";

    expenseNote.value = "";

    editIndex = -1;

    saveExpense.innerHTML =

    '<i class="fa-solid fa-plus"></i> Add Expense';

}
// ==========================================
// FINAL INITIALIZATION
// ==========================================

// Update Dashboard Finance Data
function refreshDashboardData(){

    let totalExpense = 0;

    expenses.forEach(expense=>{

        totalExpense += Number(expense.amount);

    });

    financeData.expense = totalExpense;

    financeData.balance =

        financeData.openingBalance -

        totalExpense;

    financeData.saving =

        financeData.balance;

    localStorage.setItem(

        "financeData",

        JSON.stringify(financeData)

    );

}


// Initial Load
refreshDashboardData();

renderExpenses();


// Auto Refresh When Returning
window.addEventListener("focus",function(){

    expenses =

    JSON.parse(localStorage.getItem("expenses")) || [];

    financeData =

    JSON.parse(localStorage.getItem("financeData")) ||

    financeData;

    renderExpenses();

});


// Success Message
console.log("ExpenseFlow Expense Manager Loaded Successfully");