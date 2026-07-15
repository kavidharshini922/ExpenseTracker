// ==========================================
// ExpenseFlow Setup
// ==========================================

// If setup is already completed,
// go directly to Dashboard.

if (localStorage.getItem("setupCompleted") === "true") {
    window.location.href = "dashboard.html";
}

// ------------------------------------------
// FORM ELEMENTS
// ------------------------------------------

const setupForm = document.getElementById("setupForm");
const fullName = document.getElementById("fullName");
const openingBalance = document.getElementById("openingBalance");
const monthlyIncome = document.getElementById("monthlyIncome");
const savingGoal = document.getElementById("savingGoal");
const currency = document.getElementById("currency");

// ------------------------------------------
// SAVE DATA
// ------------------------------------------

setupForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const financeData = {

        userName: fullName.value.trim(),

        openingBalance: Number(openingBalance.value),

        income: Number(monthlyIncome.value),

        expense: 0,

        balance: Number(openingBalance.value),

        saving: Number(openingBalance.value),

        savingGoal: Number(savingGoal.value) || 0

    };

    // Save finance data
    localStorage.setItem(
        "financeData",
        JSON.stringify(financeData)
    );

    // Mark setup completed
    localStorage.setItem(
        "setupCompleted",
        "true"
    );

    // Save currency
    localStorage.setItem(
        "currency",
        currency.value
    );

    // Save username
    if (fullName.value.trim() !== "") {

        localStorage.setItem(
            "userName",
            fullName.value.trim()
        );

    }

    alert("Welcome to ExpenseFlow!");

    // Go to Dashboard
    window.location.href = "dashboard.html";

});