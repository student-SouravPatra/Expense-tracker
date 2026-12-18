// Expense Tracker - Professional JavaScript
// Day 1: Add expense, see list, see total
// Day 2: Categories (food, travel, books, other)
// Day 3: Data stays after refresh (localStorage)
// Day 4: Login system (localStorage-based)
// Day 5: Dark mode toggle (persisted in localStorage)
// Day 6: Category chart using Chart.js
// Day 7: AI Summary (frontend-powered insights)

// ============================================
// DOM ELEMENTS
// ============================================
const loginOverlay = document.getElementById('loginOverlay');
const mainApp = document.getElementById('mainApp');
const loginUser = document.getElementById('loginUser');
const loginBtn = document.getElementById('loginBtn');
const logoutBtn = document.getElementById('logoutBtn');
const currentUserDisplay = document.getElementById('currentUser');

const itemInput = document.getElementById('itemInput');
const amountInput = document.getElementById('amountInput');
const categorySelect = document.getElementById('categorySelect');
const addBtn = document.getElementById('addBtn');
const expenseList = document.getElementById('expenseList');
const totalDisplay = document.getElementById('totalDisplay');

const darkModeToggle = document.getElementById('darkModeToggle');
const aiSummaryText = document.getElementById('aiSummaryText');
const refreshAI = document.getElementById('refreshAI');

// ============================================
// STATE
// ============================================
let currentUser = null;
let expenses = JSON.parse(localStorage.getItem('expenses_' + (currentUser || 'default'))) || [];
let chartInstance = null;

// ============================================
// DAY 4: LOGIN SYSTEM
// ============================================

// Check if user is already logged in
function checkAuth() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = savedUser;
        currentUserDisplay.textContent = currentUser;
        loginOverlay.style.display = 'none';
        mainApp.style.display = 'block';
        expenses = JSON.parse(localStorage.getItem('expenses_' + currentUser)) || [];
        renderExpenses();
        updateChart();
        generateAISummary();
    }
}

// Login handler
loginBtn.addEventListener('click', function () {
    const username = loginUser.value.trim();
    if (username === '') {
        alert('Please enter a username.');
        return;
    }

    currentUser = username;
    localStorage.setItem('currentUser', currentUser);
    currentUserDisplay.textContent = currentUser;
    loginOverlay.style.display = 'none';
    mainApp.style.display = 'block';

    // Load user's expenses or start fresh
    expenses = JSON.parse(localStorage.getItem('expenses_' + currentUser)) || [];
    renderExpenses();
    updateChart();
    generateAISummary();
});

// Allow Enter key to login
loginUser.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') loginBtn.click();
});

// Logout handler
logoutBtn.addEventListener('click', function () {
    currentUser = null;
    localStorage.removeItem('currentUser');
    expenses = [];
    localStorage.removeItem('expenses_' + currentUser);
    loginOverlay.style.display = 'flex';
    mainApp.style.display = 'none';
    loginUser.value = '';
});

// ============================================
// DAY 5: DARK MODE
// ============================================

// Check saved theme preference
function checkTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        darkModeToggle.textContent = '☀️ Light Mode';
        darkModeToggle.setAttribute('aria-toggle', 'Light Mode');
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
        darkModeToggle.textContent = '🌙 Dark Mode';
        darkModeToggle.setAttribute('aria-toggle', 'Dark Mode');
    }
}

// Toggle theme
darkModeToggle.addEventListener('click', function () {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    if (currentTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
        darkModeToggle.textContent = '🌙 Dark Mode';
        darkModeToggle.setAttribute('aria-toggle', 'Dark Mode');
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        darkModeToggle.textContent = '☀️ Light Mode';
        darkModeToggle.setAttribute('aria-toggle', 'Light Mode');
    }
    // Re-render chart with new theme colors
    if (chartInstance) {
        updateChart();
    }
});

// ============================================
// DAY 1: ADD EXPENSE
// ============================================

addBtn.addEventListener('click', function () {
    const item = itemInput.value.trim();
    const amount = parseFloat(amountInput.value);
    const category = categorySelect.value;

    // Validation
    if (item === '' || isNaN(amount) || amount <= 0) {
        alert('Please enter a valid item and amount.');
        return;
    }

    const expense = {
        id: Date.now(),
        item: item,
        amount: amount,
        category: category,
        date: new Date().toLocaleDateString()
    };

    expenses.push(expense);

    // Day 3: Save to localStorage (per user)
    localStorage.setItem('expenses_' + currentUser, JSON.stringify(expenses));

    // Clear inputs
    itemInput.value = '';
    amountInput.value = '';
    categorySelect.selectedIndex = 0;

    // Re-render
    renderExpenses();
    updateChart();
    generateAISummary();
});

// ============================================
// DAY 1 + 2: RENDER EXPENSES & TOTAL
// ============================================

function renderExpenses() {
    expenseList.innerHTML = '';
    let total = 0;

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

    if (expenses.length === 0) {
        expenseList.innerHTML = '<li class="empty-state">No expenses yet. Add your first expense!</li>';
    }

    totalDisplay.textContent = total;
}

// Render on load
renderExpenses();

// ============================================
// DAY 6: CATEGORY CHART (Chart.js)
// ============================================

function updateChart() {
    const ctx = document.getElementById('categoryChart').getContext('2d');

    // Calculate totals per category
    const categoryTotals = {
        food: 0,
        travel: 0,
        books: 0,
        other: 0
    };

    for (let i = 0; i < expenses.length; i++) {
        const cat = expenses[i].category;
        if (categoryTotals.hasOwnProperty(cat)) {
            categoryTotals[cat] += expenses[i].amount;
        }
    }

    // Destroy existing chart if present
    if (chartInstance) {
        chartInstance.destroy();
    }

    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const textColor = isDark ? '#e94560' : '#333333';
    const gridColor = isDark ? '#2a2a4a' : '#eeeeee';

    chartInstance = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['🍔 Food', '✈️ Travel', '📚 Books', '📦 Other'],
            datasets: [{
                data: [
                    categoryTotals.food,
                    categoryTotals.travel,
                    categoryTotals.books,
                    categoryTotals.other
                ],
                backgroundColor: isDark
                    ? ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4']
                    : ['#e74c3c', '#3498db', '#2ecc71', '#9b59b6'],
                borderWidth: 0,
                hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: textColor,
                        font: { size: 12 }
                    }
                },
                title: {
                    display: false
                }
            },
            elements: {
                arc: {
                    borderWidth: 0
                }
            }
        }
    });
}

// ============================================
// DAY 7: AI SUMMARY (Frontend-Powered Insights)
// ============================================

function generateAISummary() {
    if (expenses.length === 0) {
        aiSummaryText.textContent = 'Add some expenses to get your AI-powered spending insights.';
        return;
    }

    const total = expenses.reduce((sum, e) => sum + e.amount, 0);
    const categoryTotals = {};

    for (let i = 0; i < expenses.length; i++) {
        const cat = expenses[i].category;
        categoryTotals[cat] = (categoryTotals[cat] || 0) + expenses[i].amount;
    }

    // Find top spending category
    let topCategory = 'Other';
    let topAmount = 0;
    for (const [cat, amt] of Object.entries(categoryTotals)) {
        if (amt > topAmount) {
            topAmount = amt;
            topCategory = cat;
        }
    }

    const topCategoryEmoji = { food: '🍔', travel: '✈️', books: '📚', other: '📦' };
    const topCategoryName = { food: 'Food', travel: 'Travel', books: 'Books', other: 'Other' };

    const percentage = ((topAmount / total) * 100).toFixed(0);
    const avgExpense = (total / expenses.length).toFixed(0);

    // Generate insight message
    let insight = '';
    if (topCategory === 'food' && percentage > 40) {
        insight = `You spent ₹${total} across ${expenses.length} expenses. ${topCategoryEmoji[topCategory]} ${topCategoryName[topCategory]} is your biggest category at ${percentage}% — that's ₹${topAmount}. Try cooking at home more to save!`;
    } else if (topCategory === 'travel' && percentage > 30) {
        insight = `You spent ₹${total} across ${expenses.length} expenses. ${topCategoryEmoji[topCategory]} ${topCategoryName[topCategory]} takes ${percentage}% of your budget (₹${topAmount}). Consider a monthly pass for savings!`;
    } else if (topCategory === 'books') {
        insight = `You spent ₹${total} across ${expenses.length} expenses. ${topCategoryEmoji[topCategory]} ${topCategoryName[topCategory]} is your top category at ${percentage}% (₹${topAmount}). Great investment in knowledge!`;
    } else {
        insight = `You spent ₹${total} across ${expenses.length} expenses. Your average expense is ₹${avgExpense}. ${topCategoryEmoji[topCategory]} ${topCategoryName[topCategory]} leads at ${percentage}% (₹${topAmount}). Keep tracking!`;
    }

    aiSummaryText.textContent = insight;
}

refreshAI.addEventListener('click', function () {
    generateAISummary();
});

// ============================================
// INITIALIZE ON LOAD
// ============================================

checkAuth();
checkTheme();

// Initialize chart after DOM is ready
setTimeout(() => {
    updateChart();
}, 100);