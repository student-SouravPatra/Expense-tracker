// Expense Tracker - JavaScript
// Day 1: Add expense, see list, see total
// Day 2: Categories (food, travel, books, other)
// Day 3: Data stays after refresh (localStorage)

// Get references to DOM elements
const itemInput = document.getElementById('itemInput');
const amountInput = document.getElementById('amountInput');
const categorySelect = document.getElementById('categorySelect');
const addBtn = document.getElementById('addBtn');
const expenseList = document.getElementById('expenseList');
const totalDisplay = document.getElementById('totalDisplay');

// Day 3: Load expenses from localStorage on page load
// If nothing saved yet, start with an empty array
let expenses = JSON.parse(localStorage.getItem('expenses')) || [];

// Day 1: Add expense when button is clicked
addBtn.addEventListener('click', function () {
    const item = itemInput.value.trim();
    const amount = parseFloat(amountInput.value);
    const category = categorySelect.value;

    // Day 1: Basic validation - item must not be empty, amount must be valid and positive
    if (item === '' || isNaN(amount) || amount <= 0) {
        alert('Please enter a valid item and amount.');
        return;
    }

    // Create expense object
    const expense = {
        id: Date.now(),
        item: item,
        amount: amount,
        category: category
    };

    // Add to array
    expenses.push(expense);

    // Day 3: Save to localStorage so data stays after refresh
    localStorage.setItem('expenses', JSON.stringify(expenses));

    // Clear inputs
    itemInput.value = '';
    amountInput.value = '';
    categorySelect.selectedIndex = 0;

    // Re-render the list and total
    renderExpenses();
});

// Day 1 + Day 2: Render all expenses to the list and update total
function renderExpenses() {
    // Clear the list
    expenseList.innerHTML = '';

    let total = 0;

    // Loop through expenses and create list items
    for (let i = 0; i < expenses.length; i++) {
        const expense = expenses[i];
        total += expense.amount;

        const li = document.createElement('li');
        li.className = 'expense-item';
        li.innerHTML = `
            <div class="expense-details">
                <span class="expense-name">${expense.item}</span>
                <span class="expense-category">${expense.category}</span>
            </div>
            <span class="expense-amount">₹${expense.amount}</span>
        `;
        expenseList.appendChild(li);
    }

    // Show empty state if no expenses
    if (expenses.length === 0) {
        expenseList.innerHTML = '<li class="empty-state">No expenses yet. Add your first expense!</li>';
    }

    // Day 1: Update total display
    totalDisplay.textContent = total;
}

// Day 1: Render existing expenses on page load
renderExpenses();