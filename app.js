if (!localStorage.getItem("balance")) {
    localStorage.setItem("balance", 8000);
}

if (!localStorage.getItem("transactions")) {
    localStorage.setItem("transactions", JSON.stringify([
        {
            type: "DEPOSIT",
            amount: 1500
        },
        {
            type: "WITHDRAW",
            amount: -1500
        },
        {
            type: "WITHDRAW",
            amount: -500
        },
        {
            type: "DEPOSIT",
            amount: 2000
        },
        {
            type: "WITHDRAW",
            amount: -500
        },
        {
            type: "DEPOSIT",
            amount: 500
        }
    ]));
}

function getBalance() {
    return parseFloat(localStorage.getItem("balance"));
}

function setBalance(amount) {
    localStorage.setItem("balance", amount);
}

function getTransactions() {
    return JSON.parse(localStorage.getItem("transactions"));
}

function setTransactions(data) {
    localStorage.setItem("transactions", JSON.stringify(data));
}

function updateDashboard() {

    let balanceElement = document.getElementById("balance");

    if (balanceElement) {
        balanceElement.innerText = "₹ " + getBalance().toFixed(2);
    }

    let transactionContainer = document.getElementById("transactions");

    if (transactionContainer) {

        let transactions = getTransactions().reverse();

        transactionContainer.innerHTML = "";

        transactions.forEach(function(item) {

            let div = document.createElement("div");
            div.classList.add("transaction-item");

            let colorClass = item.amount >= 0 ? "green" : "red";

            div.innerHTML = `
                <span>${item.type}</span>
                <span class="${colorClass}">
                    ${item.amount >= 0 ? '+' : '-'}₹${Math.abs(item.amount).toFixed(2)}
                </span>
            `;

            transactionContainer.appendChild(div);
        });
    }
}

function addTransaction(type, amount) {
    let transactions = getTransactions();
    transactions.push({
        type: type,
        amount: amount
    });
    setTransactions(transactions);
}

function depositMoney() {
    let amount = parseFloat(document.getElementById("depositAmount").value);

    if (isNaN(amount) || amount <= 0) {
        alert("Enter Valid Amount");
        return;
    }

    let balance = getBalance();
    balance += amount;
    setBalance(balance);
    addTransaction("DEPOSIT", amount);
    alert("Money Deposited Successfully");
    window.location.href = "index.html";
}

function withdrawMoney() {
    let amount = parseFloat(document.getElementById("withdrawAmount").value);

    if (isNaN(amount) || amount <= 0) {
        alert("Enter Valid Amount");
        return;
    }

    let balance = getBalance();

    if (amount > balance) {
        alert("Insufficient Balance");
        return;
    }

    balance -= amount;
    setBalance(balance);
    addTransaction("WITHDRAW", -amount);
    alert("Money Withdrawn Successfully");
    window.location.href = "index.html";
}

function transferMoney() {
    let sender = document.getElementById("sender").value;
    let receiver = document.getElementById("receiver").value;
    let amount = parseFloat(document.getElementById("transferAmount").value);

    if (sender === "" || receiver === "") {
        alert("Enter Account Details");
        return;
    }

    if (isNaN(amount) || amount <= 0) {
        alert("Enter Valid Amount");
        return;
    }

    let balance = getBalance();

    if (amount > balance) {
        alert("Insufficient Balance");
        return;
    }

    balance -= amount;
    setBalance(balance);
    addTransaction("TRANSFER", -amount);
    alert("₹" + amount + " transferred to Account " + receiver);
    window.location.href = "index.html";
}
window.onload = updateDashboard;