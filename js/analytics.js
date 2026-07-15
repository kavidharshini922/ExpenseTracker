// ==========================================
// ExpenseFlow Analytics
// ==========================================


// ------------------------------------------
// LOAD DATA
// ------------------------------------------

let expenses =

JSON.parse(localStorage.getItem("expenses")) || [];

let budgets =

JSON.parse(localStorage.getItem("budgets")) || [];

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
// CHART ELEMENTS
// ------------------------------------------

const monthlyExpenseChart =

document.getElementById("monthlyExpenseChart");

const categoryExpenseChart =

document.getElementById("categoryExpenseChart");

const budgetChart =

document.getElementById("budgetChart");

const totalIncome =

document.getElementById("totalIncome");

const totalExpense =

document.getElementById("totalExpense");

const totalSavings =

document.getElementById("totalSavings");
// ==========================================
// ANALYTICS SUMMARY
// ==========================================

const analyticsIncome =
document.getElementById("analyticsIncome");

const analyticsExpense =
document.getElementById("analyticsExpense");

const analyticsSavings =
document.getElementById("analyticsSavings");

const analyticsRate =
document.getElementById("analyticsRate");


// ------------------------------------------
// UPDATE SUMMARY
// ------------------------------------------

function updateAnalyticsSummary(){

    analyticsIncome.textContent =

    currentCurrency +

    financeData.income.toLocaleString();

    analyticsExpense.textContent =

    currentCurrency +

    financeData.expense.toLocaleString();

    analyticsSavings.textContent =

    currentCurrency +

    financeData.saving.toLocaleString();

    let savingRate = 0;

    if(financeData.income > 0){

        savingRate =

        (financeData.saving /

        financeData.income) * 100;

    }

    analyticsRate.textContent =

    savingRate.toFixed(1) + "%";

}

updateAnalyticsSummary();
// ==========================================
// EXPENSE BY CATEGORY CHART
// ==========================================

const categoryChartCanvas =
document.getElementById("categoryChart");

if(categoryChartCanvas){

    const categoryTotals={

        Food:0,

        Travel:0,

        Shopping:0,

        Bills:0,

        Health:0,

        Entertainment:0,

        Other:0

    };

    expenses.forEach(expense=>{

        const category =

        expense.category || "Other";

        if(categoryTotals.hasOwnProperty(category)){

            categoryTotals[category] +=

            Number(expense.amount);

        }

        else{

            categoryTotals.Other +=

            Number(expense.amount);

        }

    });

    new Chart(

        categoryChartCanvas,

        {

            type:"doughnut",

            data:{

                labels:Object.keys(categoryTotals),

                datasets:[{

                    data:Object.values(categoryTotals),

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
// ==========================================
// MONTHLY EXPENSE TREND CHART
// ==========================================

const monthlyChartCanvas =
document.getElementById("monthlyChart");

if(monthlyChartCanvas){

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

    const monthlyTotals =
    new Array(12).fill(0);

    expenses.forEach(expense=>{

        if(expense.date){

            const month =

            new Date(expense.date).getMonth();

            monthlyTotals[month] +=

            Number(expense.amount);

        }

    });

    new Chart(

        monthlyChartCanvas,

        {

            type:"line",

            data:{

                labels:monthNames,

                datasets:[{

                    label:"Monthly Expenses",

                    data:monthlyTotals,

                    borderColor:"#6C63FF",

                    backgroundColor:"rgba(108,99,255,0.15)",

                    fill:true,

                    tension:0.4,

                    pointRadius:5,

                    pointHoverRadius:7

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
// ==========================================
// FINANCIAL INSIGHTS
// ==========================================

const insight1 =
document.getElementById("insight1");

const insight2 =
document.getElementById("insight2");

const insight3 =
document.getElementById("insight3");

const insight4 =
document.getElementById("insight4");

function updateInsights(){

    // -----------------------------
    // Insight 1 - Monthly Spending
    // -----------------------------

    insight1.textContent =

    "Total spending: " +

    currentCurrency +

    financeData.expense.toLocaleString();


    // -----------------------------
    // Insight 2 - Top Category
    // -----------------------------

    const categoryTotals = {};

    expenses.forEach(expense=>{

        if(!categoryTotals[expense.category]){

            categoryTotals[expense.category] = 0;

        }

        categoryTotals[expense.category] +=

        Number(expense.amount);

    });

    let topCategory = "No Expenses";

    let highestAmount = 0;

    for(const category in categoryTotals){

        if(categoryTotals[category] > highestAmount){

            highestAmount = categoryTotals[category];

            topCategory = category;

        }

    }

    insight2.textContent =

    "Top Expense Category: " +

    topCategory;


    // -----------------------------
    // Insight 3 - Savings
    // -----------------------------

    insight3.textContent =

    "Current Savings: " +

    currentCurrency +

    financeData.saving.toLocaleString();


    // -----------------------------
    // Insight 4 - Budget Usage
    // -----------------------------

    if(budgets.length === 0){

        insight4.textContent =

        "No budgets created.";

    }

    else{

        let totalBudget = 0;

        budgets.forEach(budget=>{

            totalBudget += Number(budget.amount);

        });

        const utilization =

        totalBudget > 0 ?

        (financeData.expense / totalBudget) * 100

        :

        0;

        insight4.textContent =

        "Budget Utilization: " +

        utilization.toFixed(1) +

        "%";

    }

}

updateInsights();
// ==========================================
// AUTO REFRESH
// ==========================================

window.addEventListener("focus",function(){

    expenses =

    JSON.parse(localStorage.getItem("expenses")) || [];

    budgets =

    JSON.parse(localStorage.getItem("budgets")) || [];

    financeData =

    JSON.parse(localStorage.getItem("financeData")) || {

        openingBalance:0,

        income:0,

        expense:0,

        balance:0,

        saving:0

    };

    currentCurrency =

    localStorage.getItem("currency") || "₹";

    updateAnalyticsSummary();

    updateInsights();

});


// ==========================================
// INITIAL LOAD
// ==========================================

updateAnalyticsSummary();

updateInsights();


// ==========================================
// DEBUG
// ==========================================

console.log("ExpenseFlow Analytics Loaded Successfully");