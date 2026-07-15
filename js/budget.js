// ==========================================
// ExpenseFlow Budget Manager
// ==========================================


// ------------------------------------------
// LOAD DATA
// ------------------------------------------

let budgets =

JSON.parse(localStorage.getItem("budgets")) || [];

let expenses =

JSON.parse(localStorage.getItem("expenses")) || [];

let currentCurrency =

localStorage.getItem("currency") || "₹";


// ------------------------------------------
// FORM ELEMENTS
// ------------------------------------------

const budgetCategory =

document.getElementById("budgetCategory");

const budgetAmount =

document.getElementById("budgetAmount");

const saveBudget =

document.getElementById("saveBudget");

const budgetTableBody =

document.getElementById("budgetTableBody");

let editBudgetIndex = -1;
// ------------------------------------------
// RENDER BUDGET TABLE
// ------------------------------------------

function renderBudgets(){

    budgetTableBody.innerHTML = "";

    if(budgets.length === 0){

        budgetTableBody.innerHTML =

        `
        <tr>

            <td colspan="6"
            style="text-align:center;padding:30px;color:#94A3B8;">

            No budget added yet.

            </td>

        </tr>
        `;

        return;

    }

    budgets.forEach((budget,index)=>{

        let spent = 0;

        expenses.forEach(expense=>{

            if(expense.category === budget.category){

                spent += Number(expense.amount);

            }

        });

        const remaining =

        budget.amount - spent;

        let progress =

        (spent / budget.amount) * 100;

        if(progress > 100){

            progress = 100;

        }

        budgetTableBody.innerHTML +=

        `
        <tr>

            <td>${budget.category}</td>

            <td>${currentCurrency}${budget.amount.toLocaleString()}</td>

            <td>${currentCurrency}${spent.toLocaleString()}</td>

            <td>${currentCurrency}${remaining.toLocaleString()}</td>

            <td>

                <div class="progress">

                    <div
                    class="progress-bar"

                    style="width:${progress}%">

                    </div>

                </div>

                ${progress.toFixed(0)}%

            </td>

            <td>

                <button

                class="editBtn"

                onclick="editBudget(${index})">

                <i class="fa-solid fa-pen"></i>

                </button>

                <button

                class="deleteBtn"

                onclick="deleteBudget(${index})">

                <i class="fa-solid fa-trash"></i>

                </button>

            </td>

        </tr>

        `;

    });

}

renderBudgets();
// ------------------------------------------
// SAVE / UPDATE BUDGET
// ------------------------------------------

saveBudget.addEventListener("click", function () {

    if (

        budgetCategory.value === "" ||

        budgetAmount.value.trim() === ""

    ) {

        alert("Please select a category and enter a budget amount.");

        return;

    }

    const newBudget = {

        category: budgetCategory.value,

        amount: Number(budgetAmount.value)

    };

    // Check for duplicate category
    const existingIndex = budgets.findIndex(

        budget =>

        budget.category === newBudget.category

    );

    if (editBudgetIndex === -1) {

        if (existingIndex !== -1) {

            alert("Budget for this category already exists.");

            return;

        }

        budgets.push(newBudget);

    }

    else {

        budgets[editBudgetIndex] = newBudget;

        editBudgetIndex = -1;

        saveBudget.innerHTML =
        '<i class="fa-solid fa-plus"></i> Add Budget';

    }

    localStorage.setItem(

        "budgets",

        JSON.stringify(budgets)

    );

    renderBudgets();

    clearBudgetForm();

    alert("Budget saved successfully.");

});
// ------------------------------------------
// EDIT BUDGET
// ------------------------------------------

function editBudget(index){

    const budget = budgets[index];

    budgetCategory.value =
    budget.category;

    budgetAmount.value =
    budget.amount;

    editBudgetIndex = index;

    saveBudget.innerHTML =
    '<i class="fa-solid fa-floppy-disk"></i> Update Budget';

    budgetCategory.focus();

}
// ------------------------------------------
// DELETE BUDGET
// ------------------------------------------

function deleteBudget(index){

    const confirmDelete = confirm(

        "Are you sure you want to delete this budget?"

    );

    if(!confirmDelete){

        return;

    }

    budgets.splice(index,1);

    localStorage.setItem(

        "budgets",

        JSON.stringify(budgets)

    );

    renderBudgets();

    clearBudgetForm();

    alert("Budget deleted successfully.");

}
// ------------------------------------------
// CLEAR BUDGET FORM
// ------------------------------------------

function clearBudgetForm(){

    budgetCategory.selectedIndex = 0;

    budgetAmount.value = "";

    editBudgetIndex = -1;

    saveBudget.innerHTML =
    '<i class="fa-solid fa-plus"></i> Add Budget';

}


// ------------------------------------------
// AUTO REFRESH DATA
// ------------------------------------------

window.addEventListener("focus",function(){

    budgets =

    JSON.parse(localStorage.getItem("budgets")) || [];

    expenses =

    JSON.parse(localStorage.getItem("expenses")) || [];

    currentCurrency =

    localStorage.getItem("currency") || "₹";

    renderBudgets();

});
// ==========================================
// FINAL INITIALIZATION
// ==========================================

// ------------------------------------------
// CHECK BUDGET STATUS
// ------------------------------------------

function checkBudgetStatus(){

    budgets.forEach(budget=>{

        let spent = 0;

        expenses.forEach(expense=>{

            if(expense.category === budget.category){

                spent += Number(expense.amount);

            }

        });

        if(spent > budget.amount){

            console.log(

                budget.category +

                " budget exceeded."

            );

        }

        else if(spent >= (budget.amount * 0.8)){

            console.log(

                budget.category +

                " budget is almost full."

            );

        }

    });

}


// ------------------------------------------
// INITIAL LOAD
// ------------------------------------------

renderBudgets();

checkBudgetStatus();


// ------------------------------------------
// REFRESH WHEN RETURNING
// ------------------------------------------

window.addEventListener("storage",function(){

    budgets =

    JSON.parse(localStorage.getItem("budgets")) || [];

    expenses =

    JSON.parse(localStorage.getItem("expenses")) || [];

    currentCurrency =

    localStorage.getItem("currency") || "₹";

    renderBudgets();

    checkBudgetStatus();

});


// ------------------------------------------
// DEBUG
// ------------------------------------------

console.log("ExpenseFlow Budget Manager Loaded Successfully");