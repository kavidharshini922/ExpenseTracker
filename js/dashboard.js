
// ==========================================
// ExpenseFlow Dashboard
// ==========================================


// ------------------------------------------
// USER WELCOME
// ------------------------------------------

const userEmail =
localStorage.getItem("userEmail") || "Guest";

const welcomeText =
document.querySelector(".dashboard-header p");

if(welcomeText){

    welcomeText.textContent =
    "Welcome, " +
    userEmail +
    " • Manage your finances smarter.";

}


// ------------------------------------------
// DASHBOARD ELEMENTS
// ------------------------------------------

const balanceAmount =
document.getElementById("balanceAmount");

const incomeAmount =
document.getElementById("incomeAmount");

const expenseAmount =
document.getElementById("expenseAmount");

const savingAmount =
document.getElementById("savingAmount");

const currencySelect =
document.getElementById("currency");



// ------------------------------------------
// LOAD FINANCE DATA
// ------------------------------------------

let financeData =
JSON.parse(localStorage.getItem("financeData"));

if(!financeData){

    financeData={

        openingBalance:0,

        income:0,

        expense:0,

        balance:0,

        saving:0

    };

}


// ------------------------------------------
// LOAD CURRENCY
// ------------------------------------------

let currentCurrency =
localStorage.getItem("currency") || "₹";

if(currencySelect){

    currencySelect.value=currentCurrency;

}
// ------------------------------------------
// UPDATE DASHBOARD
// ------------------------------------------

function updateDashboard(){

    balanceAmount.textContent =
    currentCurrency +
    financeData.balance.toLocaleString();

    incomeAmount.textContent =
    currentCurrency +
    financeData.income.toLocaleString();

    expenseAmount.textContent =
    currentCurrency +
    financeData.expense.toLocaleString();

    savingAmount.textContent =
    currentCurrency +
    financeData.saving.toLocaleString();

}

updateDashboard();



// ------------------------------------------
// CURRENCY MANAGEMENT
// ------------------------------------------

if(currencySelect){

    currencySelect.addEventListener("change",function(){

        currentCurrency=this.value;

        localStorage.setItem(

            "currency",

            currentCurrency

        );

        updateDashboard();

    });

}


// ------------------------------------------
// CALCULATE DASHBOARD DATA
// ------------------------------------------

function calculateDashboard(){

    const expenses =

    JSON.parse(localStorage.getItem("expenses")) || [];

    let totalExpense = 0;

    expenses.forEach(item=>{

        totalExpense += Number(item.amount);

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

    updateDashboard();

}

calculateDashboard();


// ------------------------------------------
// REFRESH DASHBOARD
// ------------------------------------------

window.addEventListener("focus",function(){

    financeData =

    JSON.parse(localStorage.getItem("financeData")) ||

    financeData;

    calculateDashboard();

});
// ------------------------------------------
// EDIT FINANCE
// ------------------------------------------

const editFinance =
document.getElementById("editFinance");

if(editFinance){

    editFinance.addEventListener("click",function(){

        financeModal.style.display="flex";

        setupBalance.value=
        financeData.openingBalance;

        setupIncome.value=
        financeData.income;

        setupCurrency.value=
        currentCurrency;

    });

}


// ------------------------------------------
// RESET FINANCE
// ------------------------------------------

const resetFinance =
document.getElementById("resetFinance");

if(resetFinance){

    resetFinance.addEventListener("click",function(){

        const confirmReset =

        confirm(

            "Are you sure you want to reset all finance data?"

        );

        if(!confirmReset){

            return;

        }

        localStorage.removeItem("financeData");

        localStorage.removeItem("expenses");

        localStorage.removeItem("budgets");

        financeData={

            openingBalance:0,

            income:0,

            expense:0,

            balance:0,

            saving:0

        };

        updateDashboard();

        financeModal.style.display="flex";

    });

}


// ------------------------------------------
// SAVE DATA BEFORE LEAVING
// ------------------------------------------

window.addEventListener("beforeunload",function(){

    localStorage.setItem(

        "financeData",

        JSON.stringify(financeData)

    );

});
// ------------------------------------------
// DYNAMIC EXPENSE CHART
// ------------------------------------------

const expenseChartCanvas =
document.getElementById("expenseChart");

if(expenseChartCanvas){

    const expenses =

    JSON.parse(localStorage.getItem("expenses")) || [];

    const monthNames=[

        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec"

    ];

    const monthlyExpense =
    new Array(12).fill(0);

    expenses.forEach(exp=>{

        if(exp.date){

            const month =

            new Date(exp.date).getMonth();

            monthlyExpense[month] +=

            Number(exp.amount);

        }

    });

    new Chart(

        expenseChartCanvas,

        {

            type:"bar",

            data:{

                labels:monthNames,

                datasets:[{

                    label:"Monthly Expenses",

                    data:monthlyExpense,

                    backgroundColor:"#6C63FF",

                    borderRadius:12,

                    maxBarThickness:40

                }]

            },

            options:{

                responsive:true,

                maintainAspectRatio:false,

                plugins:{

                    legend:{

                        display:false

                    }

                },

                scales:{

                    y:{

                        beginAtZero:true

                    }

                }

            }

        }

    );

}
// ------------------------------------------
// DYNAMIC CATEGORY CHART
// ------------------------------------------

const categoryChartCanvas =
document.getElementById("categoryChart");

if(categoryChartCanvas){

    const expenses =

    JSON.parse(localStorage.getItem("expenses")) || [];

    const categoryData={

        Food:0,

        Travel:0,

        Shopping:0,

        Bills:0,

        Health:0,

        Entertainment:0,

        Other:0

    };

    expenses.forEach(exp=>{

        const category=

        exp.category || "Other";

        if(categoryData.hasOwnProperty(category)){

            categoryData[category]+=

            Number(exp.amount);

        }else{

            categoryData.Other+=

            Number(exp.amount);

        }

    });

    new Chart(

        categoryChartCanvas,

        {

            type:"doughnut",

            data:{

                labels:Object.keys(categoryData),

                datasets:[{

                    data:Object.values(categoryData),

                    backgroundColor:[

                        "#6C63FF",

                        "#06B6D4",

                        "#F59E0B",

                        "#10B981",

                        "#EF4444",

                        "#8B5CF6",

                        "#64748B"

                    ],

                    borderWidth:0

                }]

            },

            options:{

                responsive:true,

                maintainAspectRatio:false,

                cutout:"70%",

                plugins:{

                    legend:{

                        position:"bottom"

                    }

                }

            }

        }

    );

}
// ------------------------------------------
// CARD ANIMATION
// ------------------------------------------

const cards =
document.querySelectorAll(".card");

cards.forEach((card,index)=>{

    card.style.opacity="0";

    card.style.transform="translateY(30px)";

    setTimeout(()=>{

        card.style.transition="0.5s ease";

        card.style.opacity="1";

        card.style.transform="translateY(0)";

    },index*120);

});


// ------------------------------------------
// AUTO REFRESH DASHBOARD
// ------------------------------------------

window.addEventListener("storage",function(){

    financeData =

    JSON.parse(localStorage.getItem("financeData")) ||

    financeData;

    currentCurrency =

    localStorage.getItem("currency") ||

    currentCurrency;

    calculateDashboard();

});


// ------------------------------------------
// DASHBOARD INITIALIZATION
// ------------------------------------------

function initializeDashboard(){

    financeData =

    JSON.parse(localStorage.getItem("financeData")) ||

    financeData;

    currentCurrency =

    localStorage.getItem("currency") ||

    currentCurrency;

    if(currencySelect){

        currencySelect.value=currentCurrency;

    }

    calculateDashboard();

}

initializeDashboard();


// ------------------------------------------
// DEBUG (REMOVE LATER)
// ------------------------------------------

console.log("ExpenseFlow Dashboard Loaded Successfully");