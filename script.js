const form = document.getElementById("transaction-form");

const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");

const transactionList = document.getElementById("transaction-list");

const balanceEl = document.getElementById("balance");
const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");

let transactions = [];

form.addEventListener("submit", function(e) {

    e.preventDefault();

    const transaction = {
        id: Date.now(),
        description: descriptionInput.value,
        amount: Number(amountInput.value),
        type: typeInput.value
    };

    transactions.push(transaction);

    renderTransactions();

    updateSummary();

    form.reset();

});

function renderTransactions() {

    transactionList.innerHTML = "";

    transactions.forEach(transaction => {

        const li = document.createElement("li");

        li.innerHTML = `
    <span>
        ${transaction.description} RM${transaction.amount}
    </span>

    <button onclick="deleteTransaction(${transaction.id})">
        X
    </button>
`;

        transactionList.appendChild(li);

    });

}

function updateSummary() {

    let income = 0;
    let expense = 0;

    transactions.forEach(transaction => {

        if (transaction.type === "income") {
            income += transaction.amount;
        } else {
            expense += transaction.amount;
        }

    });

    const balance = income - expense;

    incomeEl.textContent = `RM${income}`;
    expenseEl.textContent = `RM${expense}`;
    balanceEl.textContent = `RM${balance}`;

}

function deleteTransaction(id) {

    transactions = transactions.filter(
        transaction => transaction.id !== id
    );

    renderTransactions();
    updateSummary();

}