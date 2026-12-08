const CURRENCY_RATES = {
  INR: { symbol: '₹', rate: 1.0 },
  USD: { symbol: '$', rate: 0.012 },
  EUR: { symbol: '€', rate: 0.011 },
  GBP: { symbol: '£', rate: 0.0094 }
};
let activeCurrency = 'INR';

const INITIAL_TRANSACTIONS = [
  { id: 'tx-1', merchant: 'Zomato', category: 'Food & Dining', date: demoPastDate(1), method: 'HDFC Salary Account', amount: 1240, type: 'Expense', status: 'Completed', notes: 'Dinner with the product team' },
  { id: 'tx-2', merchant: 'Monthly Salary', category: 'Income', date: demoPastDate(2), method: 'HDFC Salary Account', amount: 85000, type: 'Income', status: 'Completed', notes: 'Tech Corp payroll' },
  { id: 'tx-3', merchant: 'Uber', category: 'Transport', date: demoPastDate(2), method: 'Google Pay / UPI', amount: 580, type: 'Expense', status: 'Completed', notes: 'Ride to client office' },
  { id: 'tx-4', merchant: 'Amazon India', category: 'Shopping', date: demoPastDate(3), method: 'ICICI Credit Card', amount: 3450, type: 'Expense', status: 'Completed', notes: 'Ergonomic mouse stand' },
  { id: 'tx-5', merchant: 'Tata Play Broadband', category: 'Bills & Utilities', date: demoPastDate(4), method: 'Google Pay / UPI', amount: 1150, type: 'Expense', status: 'Completed', notes: 'Fiber broadband bill' },
  { id: 'tx-6', merchant: 'Apollo Pharmacy', category: 'Healthcare', date: demoPastDate(4), method: 'Google Pay / UPI', amount: 760, type: 'Expense', status: 'Completed', notes: 'Prescription refill' },
  { id: 'tx-7', merchant: 'BookMyShow', category: 'Entertainment', date: demoPastDate(5), method: 'ICICI Credit Card', amount: 1180, type: 'Expense', status: 'Completed', notes: 'Weekend movie tickets' },
  { id: 'tx-8', merchant: 'ATM Cash Withdrawal', category: 'Transfers', date: demoPastDate(7), method: 'HDFC Salary Account', amount: 5000, type: 'Transfer', status: 'Completed', notes: 'Withdrawn to Cash Wallet' }
];

const INITIAL_BUDGETS = [
  { category: 'Food & Dining', spent: 11850, limit: 15000, rollover: 1000, color: '#f97316' },
  { category: 'Shopping', spent: 8940, limit: 10000, rollover: 500, color: '#ef4444' },
  { category: 'Transport', spent: 6420, limit: 8000, rollover: 200, color: '#10b981' },
  { category: 'Bills & Utilities', spent: 5880, limit: 7000, rollover: 0, color: '#8b5cf6' },
  { category: 'Entertainment', spent: 4260, limit: 5000, rollover: 300, color: '#ec4899' },
  { category: 'Healthcare', spent: 2980, limit: 4000, rollover: 0, color: '#06b6d4' }
];

const INITIAL_ACCOUNTS = [
  { name: 'HDFC Salary Account', balance: 78400, type: 'Bank', icon: 'landmark' },
  { name: 'ICICI Credit Card', balance: -14200, type: 'Credit Card', icon: 'credit-card' },
  { name: 'Google Pay / UPI', balance: 14250, type: 'UPI', icon: 'smartphone' },
  { name: 'Cash Wallet', balance: 4200, type: 'Cash', icon: 'wallet' }
];

const INITIAL_SPLITS = [
  { id: 'sp-1', friend: 'Rahul Sharma', desc: 'Barbecue Dinner Share', amount: 1250, settled: false },
  { id: 'sp-2', friend: 'Priya Verma', desc: 'Cab share from Airport', amount: 480, settled: false },
  { id: 'sp-3', friend: 'Arjun Das', desc: 'Airbnb weekend share', amount: 2520, settled: false }
];

function demoDueDate(day, month = null) {
  const today = new Date();
  let year = today.getFullYear();
  let targetMonth = month === null ? today.getMonth() : month;
  let target = new Date(year, targetMonth, day);
  if (target < new Date(today.getFullYear(), today.getMonth(), today.getDate())) {
    if (month === null) {
      targetMonth += 1;
      target = new Date(year, targetMonth, day);
    } else {
      target = new Date(year + 1, targetMonth, day);
    }
  }
  return target.toLocaleDateString(undefined, { day: '2-digit', month: 'short', year: 'numeric' });
}

function demoPastDate(daysAgo = 0) {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return localDateString(date);
}

const INITIAL_RECURRING = [
  { id: 'rec-1', name: 'Netflix', plan: 'Premium plan', amount: 649, frequency: 'Monthly', nextDate: demoDueDate(4), daysLeft: '', status: 'Active', method: 'ICICI Credit Card' },
  { id: 'rec-2', name: 'Apartment Rent', plan: 'Greensun Residency', amount: 22000, frequency: 'Monthly', nextDate: demoDueDate(5), daysLeft: '', status: 'Active', method: 'HDFC Salary Account' },
  { id: 'rec-3', name: 'Airtel Xstream Fiber', plan: '200 Mbps plan', amount: 1490, frequency: 'Monthly', nextDate: demoDueDate(12), daysLeft: '', status: 'Active', method: 'Google Pay / UPI' },
  { id: 'rec-4', name: 'HDFC Life Insurance', plan: 'Term protection', amount: 1248, frequency: 'Yearly', nextDate: demoDueDate(28, 9), daysLeft: '', status: 'Active', method: 'HDFC Salary Account' }
];

const INITIAL_CATEGORIES = [
  { name: 'Food & Dining', spent: 11850, transactions: 24, color: '#f97316', icon: 'utensils' },
  { name: 'Shopping', spent: 8940, transactions: 15, color: '#ef4444', icon: 'shopping-bag' },
  { name: 'Transport', spent: 6420, transactions: 18, color: '#10b981', icon: 'car' },
  { name: 'Bills & Utilities', spent: 5880, transactions: 11, color: '#8b5cf6', icon: 'zap' },
  { name: 'Entertainment', spent: 4260, transactions: 9, color: '#ec4899', icon: 'tv' },
  { name: 'Healthcare', spent: 2980, transactions: 7, color: '#06b6d4', icon: 'heart-pulse' },
  { name: 'Education', spent: 1320, transactions: 3, color: '#6366f1', icon: 'graduation-cap' },
  { name: 'Income', spent: 0, transactions: 0, color: '#10b981', icon: 'arrow-down-left' },
  { name: 'Transfers', spent: 5000, transactions: 1, color: '#64748b', icon: 'arrow-left-right' }
];

let appState = {
  transactions: [],
  budgets: [],
  accounts: [],
  splits: [],
  recurring: [],
  categories: [],
  user: { name: 'Demo User', email: 'demo@expenseflow.local', phone: '', city: '' }
};

let chartInstances = {};
let currentEditingExpenseType = 'Expense';
let currentTxFilter = { tab: 'All', search: '', category: 'All', method: 'All', sortAsc: false };

function recalculateLocalSummaries() {
  if (!Array.isArray(appState.transactions)) return;
  appState.categories = (Array.isArray(appState.categories) ? appState.categories : [...INITIAL_CATEGORIES]).map(category => {
    const matching = appState.transactions.filter(transaction => transaction.category === category.name);
    return {
      ...category,
      spent: matching.filter(transaction => transaction.type === 'Expense').reduce((sum, transaction) => sum + Number(transaction.amount || 0), 0),
      transactions: matching.length
    };
  });
  const currentMonth = localDateString().slice(0, 7);
  appState.budgets = (Array.isArray(appState.budgets) ? appState.budgets : []).map(budget => ({
    ...budget,
    spent: appState.transactions.filter(transaction => transaction.type === 'Expense' && transaction.category === budget.category && String(transaction.date || '').slice(0, 7) === currentMonth)
      .reduce((sum, transaction) => sum + Number(transaction.amount || 0), 0)
  }));
}

function loadState() {
  const stored = localStorage.getItem('expenseflow_suite_state_v2');
  if (stored) {
    try {
      const saved = JSON.parse(stored);
      appState = { ...appState, ...saved, user: { name: 'Demo User', email: 'demo@expenseflow.local', phone: '', city: '' } };
    } catch (error) {
      restoreFactoryState();
      return;
    }
  } else {
    restoreFactoryState();
    return;
  }
  recalculateLocalSummaries();
}

function saveState() {
  localStorage.setItem('expenseflow_suite_state_v2', JSON.stringify(appState));
}

function restoreFactoryState() {
  appState = {
    transactions: [...INITIAL_TRANSACTIONS],
    budgets: [...INITIAL_BUDGETS],
    accounts: [...INITIAL_ACCOUNTS],
    splits: [...INITIAL_SPLITS],
    recurring: [...INITIAL_RECURRING],
    categories: [...INITIAL_CATEGORIES],
    user: { name: 'Demo User', email: 'demo@expenseflow.local', phone: '', city: '' }
  };
  recalculateLocalSummaries();
  saveState();
}

function renderAllViews() {
  recalculateLocalSummaries();
  renderDashboard();
  renderTransactionsView();
  renderBudgetsView();
  renderAnalyticsView();
  renderRecurringView();
  renderSplitwiseView();
  renderCategoriesView();
}

function populateExpenseOptions() {
  const categorySelect = document.getElementById('modalCategory');
  const accountSelect = document.getElementById('modalPaymentMethod');
  if (!categorySelect || !accountSelect) return;
  const previousCategory = categorySelect.value;
  const previousAccount = accountSelect.value;
  const categories = appState.categories.length ? appState.categories : INITIAL_CATEGORIES;
  const accounts = appState.accounts.length ? appState.accounts : INITIAL_ACCOUNTS;
  categorySelect.innerHTML = categories.map(category => `<option value="${escapeHtml(category.name)}">${escapeHtml(category.name)}</option>`).join('');
  accountSelect.innerHTML = accounts.map(account => `<option value="${escapeHtml(account.name)}">${escapeHtml(account.name)}</option>`).join('');
  if ([...categorySelect.options].some(option => option.value === previousCategory)) categorySelect.value = previousCategory;
  if ([...accountSelect.options].some(option => option.value === previousAccount)) accountSelect.value = previousAccount;

  const filterCategory = document.getElementById('txFilterCategory');
  if (filterCategory) {
    const selected = filterCategory.value;
    filterCategory.innerHTML = '<option value="All">All categories</option>' + categories.map(category => `<option value="${escapeHtml(category.name)}">${escapeHtml(category.name)}</option>`).join('');
    if ([...filterCategory.options].some(option => option.value === selected)) filterCategory.value = selected;
  }
  const filterMethod = document.getElementById('txFilterMethod');
  if (filterMethod) {
    const selected = filterMethod.value;
    filterMethod.innerHTML = '<option value="All">All accounts / methods</option>' + accounts.map(account => `<option value="${escapeHtml(account.name)}">${escapeHtml(account.name)}</option>`).join('');
    if ([...filterMethod.options].some(option => option.value === selected)) filterMethod.value = selected;
  }
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
}

function localDateString(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

async function openCreateBudgetModal() {
  const categories = appState.categories.length ? appState.categories : INITIAL_CATEGORIES;
  const category = prompt(`Budget category (choose one):\n${categories.map(item => item.name).join(', ')}`);
  if (!category) return;
  const limit = Number(prompt(`Monthly limit for ${category}:`));
  if (!Number.isFinite(limit) || limit <= 0) return showToast('Enter a valid budget limit');
  const rollover = Number(prompt('Optional rollover amount:', '0')) || 0;
  const existing = appState.budgets.find(item => item.category.toLowerCase() === category.trim().toLowerCase());
  if (existing) { existing.limit = limit; existing.rollover = rollover; }
  else appState.budgets.unshift({ category: category.trim(), spent: 0, limit, rollover, color: '#3b82f6' });
  saveState(); renderBudgetsView(); showToast('Budget saved');
}

async function openCreateCategoryModal() {
  const name = prompt('New category name:');
  if (!name || !name.trim()) return;
  if (appState.categories.some(item => item.name.toLowerCase() === name.trim().toLowerCase())) return showToast('That category already exists');
  appState.categories.push({ name: name.trim(), spent: 0, transactions: 0, color: '#3b82f6', icon: 'tag' });
  saveState(); populateExpenseOptions(); renderCategoriesView(); showToast('Category added');
}

async function openCreateRecurringModal() {
  const name = prompt('Recurring item name:');
  if (!name || !name.trim()) return;
  const amount = Number(prompt('Amount:'));
  if (!Number.isFinite(amount) || amount <= 0) return showToast('Enter a valid amount');
  const frequency = (prompt('Frequency: Weekly, Monthly, or Yearly', 'Monthly') || 'Monthly').trim();
  if (!['Weekly', 'Monthly', 'Yearly'].includes(frequency)) return showToast('Choose Weekly, Monthly, or Yearly');
  const nextDate = prompt('Next due date (YYYY-MM-DD):', localDateString());
  if (!nextDate) return;
  const plan = prompt('Plan or note (optional):', '') || '';
  const method = prompt('Payment account (optional):', '') || '';
  const item = { name: name.trim(), amount, frequency, nextDate, plan, method, status: 'Active' };
  appState.recurring.unshift({ id: 'rec-' + Date.now(), ...item });
  saveState(); renderRecurringView(); showToast('Recurring item added');
}

function toggleSortOrder() {
  currentTxFilter.sortAsc = !currentTxFilter.sortAsc;
  renderTransactionsView();
}

function formatMoney(amountInINR) {
  const cfg = CURRENCY_RATES[activeCurrency];
  const converted = amountInINR * cfg.rate;
  if (activeCurrency === 'INR') {
    return '₹' + Math.round(converted).toLocaleString('en-IN');
  } else {
    return cfg.symbol + converted.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
}

function changeCurrency(curr) {
  activeCurrency = curr;
  document.getElementById('modalCurrencySymbol').textContent = CURRENCY_RATES[curr].symbol;
  renderDashboard();
  renderTransactionsView();
  renderBudgetsView();
  renderAnalyticsView();
  renderRecurringView();
  renderSplitwiseView();
  showToast(`Currency changed to ${curr}`);
}

function switchView(viewName) {
  const allViews = ['dashboard', 'transactions', 'budgets', 'analytics', 'recurring', 'splitwise', 'categories'];
  allViews.forEach(v => {
    const sec = document.getElementById(`view-${v}`);
    const nav = document.getElementById(`nav-${v}`);
    if (sec) sec.classList.add('hidden');
    if (nav) {
      nav.classList.remove('text-white', 'bg-blue-600/20', 'border', 'border-blue-500/30');
      nav.classList.add('text-slate-400');
    }
  });

  const activeSec = document.getElementById(`view-${viewName}`);
  const activeNav = document.getElementById(`nav-${viewName}`);
  if (activeSec) activeSec.classList.remove('hidden');
  if (activeNav) {
    activeNav.classList.remove('text-slate-400');
    activeNav.classList.add('text-white', 'bg-blue-600/20', 'border', 'border-blue-500/30');
  }

  if (window.innerWidth < 768) {
    document.getElementById('sidebar').classList.add('-translate-x-full');
  }

  if (viewName === 'dashboard') renderDashboard();
  else if (viewName === 'transactions') renderTransactionsView();
  else if (viewName === 'budgets') renderBudgetsView();
  else if (viewName === 'analytics') renderAnalyticsView();
  else if (viewName === 'recurring') renderRecurringView();
  else if (viewName === 'splitwise') renderSplitwiseView();
  else if (viewName === 'categories') renderCategoriesView();

  lucide.createIcons();
}

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('-translate-x-full');
}

function toggleTheme() {
  const html = document.documentElement;
  const isDark = html.classList.toggle('dark');
  document.getElementById('themeIcon').setAttribute('data-lucide', isDark ? 'moon' : 'sun');
  lucide.createIcons();
  showToast(isDark ? 'Dark mode enabled' : 'Light mode enabled');
}

function renderDashboard() {
  let income = 0;
  let expenses = 0;
  appState.transactions.forEach(t => {
    if (t.type === 'Income' && t.status === 'Completed') income += Number(t.amount);
    else if (t.type === 'Expense') expenses += Number(t.amount);
  });
  const savings = income - expenses;
  const totalBalance = appState.accounts.reduce((sum, account) => sum + Number(account.balance || 0), 0);

  document.getElementById('card-total-balance').textContent = formatMoney(totalBalance);
  document.getElementById('card-total-income').textContent = formatMoney(income);
  document.getElementById('card-total-expenses').textContent = formatMoney(expenses);
  document.getElementById('card-total-savings').textContent = formatMoney(savings > 0 ? savings : 0);
  document.getElementById('syncStatusText').textContent = 'Saved in this browser';

  const accContainer = document.getElementById('accountsSummaryBar');
  accContainer.innerHTML = '';
  appState.accounts.forEach(acc => {
    const item = document.createElement('div');
    item.className = "p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 flex items-center justify-between";
    item.innerHTML = `
      <div>
        <p class="font-medium text-slate-500 dark:text-slate-400 text-[11px] truncate max-w-[95px]">${escapeHtml(acc.name)}</p>
        <p class="font-bold text-slate-900 dark:text-white mt-0.5">${formatMoney(acc.balance)}</p>
      </div>
      <span class="p-1.5 rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400"><i data-lucide="${acc.icon || 'landmark'}" class="w-3.5 h-3.5"></i></span>
    `;
    accContainer.appendChild(item);
  });

  const tbody = document.getElementById('dashRecentTransactionsTable');
  tbody.innerHTML = '';
  appState.transactions.slice(0, 5).forEach(tx => {
    const isExpense = tx.type === 'Expense';
    const isTransfer = tx.type === 'Transfer';
    const tr = document.createElement('tr');
    tr.className = "hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors";
    tr.innerHTML = `
      <td class="py-3 px-5">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-lg flex items-center justify-center ${isExpense ? 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300' : (isTransfer ? 'bg-blue-50 text-blue-600' : 'bg-emerald-50 text-emerald-600')}">
            <i data-lucide="${isExpense ? 'shopping-bag' : (isTransfer ? 'arrow-left-right' : 'arrow-down-left')}" class="w-4 h-4"></i>
          </div>
          <span class="font-semibold text-slate-900 dark:text-white">${escapeHtml(tx.merchant)}</span>
        </div>
      </td>
      <td class="py-3 px-5 text-slate-600 dark:text-slate-300 font-medium">${escapeHtml(tx.category)}</td>
      <td class="py-3 px-5 text-slate-400">${escapeHtml(tx.date)}</td>
      <td class="py-3 px-5 text-slate-500">${escapeHtml(tx.method)}</td>
      <td class="py-3 px-5 text-right font-bold ${isExpense ? 'text-rose-500' : (isTransfer ? 'text-blue-600' : 'text-emerald-600')}">
        ${isExpense ? '-' : (isTransfer ? '' : '+')}${formatMoney(tx.amount)}
      </td>
    `;
    tbody.appendChild(tr);
  });

  renderDashboardCharts();
  renderDonutLegend();
  lucide.createIcons();
}

function renderDonutLegend() {
  const container = document.getElementById('dashDonutLegend');
  container.innerHTML = '';
  appState.categories.slice(0, 5).forEach(cat => {
    const item = document.createElement('div');
    item.className = 'flex items-center justify-between text-slate-600 dark:text-slate-300';
    item.innerHTML = `
      <div class="flex items-center gap-2">
        <span class="w-2.5 h-2.5 rounded-full" style="background-color: ${cat.color}"></span>
        <span class="font-medium truncate max-w-[120px]">${escapeHtml(cat.name)}</span>
      </div>
      <span class="font-semibold text-slate-800 dark:text-slate-200">${formatMoney(cat.spent)}</span>
    `;
    container.appendChild(item);
  });
  const categoryTotal = appState.categories.reduce((sum, category) => sum + Number(category.spent || 0), 0);
  const center = document.getElementById('donutCenterTotal');
  if (center) center.textContent = formatMoney(categoryTotal);
}

function getMonthlySeries(count = 6) {
  const now = new Date();
  const months = [];
  for (let offset = count - 1; offset >= 0; offset--) {
    const month = new Date(now.getFullYear(), now.getMonth() - offset, 1);
    const key = `${month.getFullYear()}-${String(month.getMonth() + 1).padStart(2, '0')}`;
    months.push({ key, label: month.toLocaleString(undefined, { month: 'short' }), income: 0, expenses: 0 });
  }
  const byMonth = new Map(months.map(month => [month.key, month]));
  appState.transactions.forEach(transaction => {
    if (transaction.status === 'Pending' || !transaction.date) return;
    const bucket = byMonth.get(String(transaction.date).slice(0, 7));
    if (!bucket) return;
    if (transaction.type === 'Income') bucket.income += Number(transaction.amount || 0);
    if (transaction.type === 'Expense') bucket.expenses += Number(transaction.amount || 0);
  });
  return months;
}

function getRecentDailyExpenses(days = 14) {
  const totals = [];
  const now = new Date();
  for (let offset = days - 1; offset >= 0; offset--) {
    const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() - offset);
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    totals.push({ key, label: date.toLocaleDateString(undefined, { day: 'numeric', month: 'short' }), amount: 0 });
  }
  const byDay = new Map(totals.map(day => [day.key, day]));
  appState.transactions.forEach(transaction => {
    if (transaction.status !== 'Pending' && transaction.type === 'Expense' && byDay.has(transaction.date)) {
      byDay.get(transaction.date).amount += Number(transaction.amount || 0);
    }
  });
  return totals;
}

function renderDashboardCharts() {
  const barCtx = document.getElementById('spendingOverviewChart')?.getContext('2d');
  if (barCtx) {
    if (chartInstances.dashBar) chartInstances.dashBar.destroy();
    const months = getMonthlySeries(6);
    chartInstances.dashBar = new Chart(barCtx, {
      type: 'bar',
      data: {
        labels: months.map(month => month.label),
        datasets: [
          { label: 'Income', data: months.map(month => month.income), backgroundColor: '#3b82f6', borderRadius: 6, barPercentage: 0.6 },
          { label: 'Expenses', data: months.map(month => month.expenses), backgroundColor: '#f97316', borderRadius: 6, barPercentage: 0.6 }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          y: { beginAtZero: true, grid: { color: 'rgba(200, 200, 200, 0.1)' }, ticks: { callback: v => (v / 1000) + 'k' } },
          x: { grid: { display: false } }
        }
      }
    });
  }

  const donutCtx = document.getElementById('donutCategoryChart')?.getContext('2d');
  if (donutCtx) {
    if (chartInstances.dashDonut) chartInstances.dashDonut.destroy();
    chartInstances.dashDonut = new Chart(donutCtx, {
      type: 'doughnut',
      data: {
        labels: appState.categories.map(c => c.name),
        datasets: [{
          data: appState.categories.map(c => c.spent),
          backgroundColor: appState.categories.map(c => c.color),
          borderWidth: 2,
          borderColor: '#ffffff'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '72%',
        plugins: { legend: { display: false } }
      }
    });
  }
}

function renderTransactionsView() {
  const tbody = document.getElementById('fullTransactionsTable');
  if (!tbody) return;
  tbody.innerHTML = '';

  let list = [...appState.transactions];
  if (currentTxFilter.tab !== 'All') {
    list = list.filter(t => t.type === currentTxFilter.tab || (currentTxFilter.tab === 'Pending' && t.status === 'Pending'));
  }
  if (currentTxFilter.search) {
    list = list.filter(t => t.merchant.toLowerCase().includes(currentTxFilter.search) || (t.notes && t.notes.toLowerCase().includes(currentTxFilter.search)));
  }
  if (currentTxFilter.category !== 'All') {
    list = list.filter(t => t.category === currentTxFilter.category);
  }
  if (currentTxFilter.method !== 'All') {
    list = list.filter(t => t.method === currentTxFilter.method);
  }
  list.sort((a, b) => currentTxFilter.sortAsc ? new Date(a.date) - new Date(b.date) : new Date(b.date) - new Date(a.date));

  document.getElementById('tx-stat-count').textContent = list.length;
  document.getElementById('txPaginationInfo').textContent = `Showing all ${list.length} transactions`;

  list.forEach(tx => {
    const isExpense = tx.type === 'Expense';
    const isTransfer = tx.type === 'Transfer';
    const tr = document.createElement('tr');
    tr.className = "hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group";
    tr.innerHTML = `
      <td class="py-3 px-5">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-lg flex items-center justify-center ${isExpense ? 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300' : (isTransfer ? 'bg-blue-50 text-blue-600' : 'bg-emerald-50 text-emerald-600')}">
            <i data-lucide="${isExpense ? 'shopping-bag' : (isTransfer ? 'arrow-left-right' : 'arrow-down-left')}" class="w-4 h-4"></i>
          </div>
          <div>
            <span class="font-semibold text-slate-900 dark:text-white block">${escapeHtml(tx.merchant)}</span>
            <span class="text-[10px] text-slate-400 block">${escapeHtml(tx.notes || '')}</span>
          </div>
        </div>
      </td>
      <td class="py-3 px-5 text-slate-600 dark:text-slate-300 font-medium">${escapeHtml(tx.category)}</td>
      <td class="py-3 px-5 text-slate-400">${escapeHtml(tx.date)}</td>
      <td class="py-3 px-5 text-slate-500">${escapeHtml(tx.method)}</td>
      <td class="py-3 px-5">
        <span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold ${tx.status === 'Completed' ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600' : 'bg-amber-50 text-amber-600'}">
          ${escapeHtml(tx.status)}
        </span>
      </td>
      <td class="py-3 px-5 text-right font-bold ${isExpense ? 'text-rose-500' : (isTransfer ? 'text-blue-600' : 'text-emerald-600')}">
        ${isExpense ? '-' : (isTransfer ? '' : '+')}${formatMoney(tx.amount)}
      </td>
      <td class="py-3 px-4 text-center">
        <button onclick="deleteTransaction('${escapeHtml(tx.id)}')" class="p-1 hover:text-rose-600 text-slate-400"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
      </td>
    `;
    tbody.appendChild(tr);
  });
  lucide.createIcons();
}

function setTxTab(type) {
  currentTxFilter.tab = type;
  renderTransactionsView();
}

function filterTransactions() {
  currentTxFilter.search = document.getElementById('txTableSearch').value.toLowerCase();
  currentTxFilter.category = document.getElementById('txFilterCategory').value;
  currentTxFilter.method = document.getElementById('txFilterMethod').value;
  renderTransactionsView();
}

function renderBudgetsView() {
  const container = document.getElementById('budgetsGridContainer');
  container.innerHTML = '';
  let totalSpent = 0;
  let totalLimit = 0;
  let totalRollover = 0;
  const today = new Date();
  const monthDays = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
  const daysRemaining = Math.max(monthDays - today.getDate(), 0);

  appState.budgets.forEach(b => {
    const spent = Number(b.spent || 0);
    const limit = Number(b.limit || 0);
    const rollover = Number(b.rollover || 0);
    totalSpent += spent;
    totalLimit += limit;
    totalRollover += rollover;
    const effectiveLimit = limit + rollover;
    const pct = effectiveLimit ? Math.min(Math.round((spent / effectiveLimit) * 100), 100) : 0;
    const card = document.createElement('div');
    card.className = "bg-white dark:bg-[#111a2e] p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4";
    card.innerHTML = `
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-2">
          <span class="w-3 h-3 rounded-full" style="background-color: ${b.color}"></span>
          <h4 class="font-bold text-slate-900 dark:text-white text-sm">${escapeHtml(b.category)}</h4>
        </div>
        <span class="text-xs px-2 py-0.5 rounded font-semibold ${pct >= 85 ? 'bg-rose-50 text-rose-600' : 'bg-emerald-50 text-emerald-600'}">
          ${pct}% used
        </span>
      </div>
      <div>
        <div class="flex justify-between text-xs mb-1">
          <span class="font-bold text-slate-900 dark:text-white">${formatMoney(spent)}</span>
          <span class="text-slate-400">Cap: ${formatMoney(effectiveLimit)}</span>
        </div>
        <div class="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
          <div class="h-full rounded-full" style="width: ${pct}%; background-color: ${b.color}"></div>
        </div>
      </div>
      <div class="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-100 dark:border-slate-800">
        <span>Rollover: <strong class="text-emerald-600">+${formatMoney(rollover)}</strong></span>
        <span>Rem: ${formatMoney(Math.max(0, effectiveLimit - spent))}</span>
      </div>
    `;
    container.appendChild(card);
  });

  document.getElementById('budgetCapText').textContent = formatMoney(totalLimit);
  document.getElementById('budgetActualSpentText').textContent = formatMoney(totalSpent);
  document.getElementById('budgetMonthText').textContent = `Monthly Cycle: ${today.toLocaleString(undefined, { month: 'long', year: 'numeric' })}`;
  document.getElementById('budgetDaysRemaining').textContent = `${daysRemaining} day${daysRemaining === 1 ? '' : 's'} remaining in this billing period`;
  document.getElementById('budgetCurrentDayText').textContent = `Current day ${today.getDate()} of ${monthDays}`;
  document.getElementById('budgetRolloverText').textContent = `${formatMoney(totalRollover)} rolled over`;
  const projected = today.getDate() ? (totalSpent / today.getDate()) * monthDays : 0;
  const allowance = daysRemaining ? Math.max(0, (totalLimit + totalRollover - totalSpent) / daysRemaining) : 0;
  document.getElementById('budgetDailyAllowanceText').textContent = `${formatMoney(allowance)}/day`;
  document.getElementById('budgetProjectedSpend').textContent = formatMoney(projected);
  const forecastNote = document.getElementById('budgetForecastNote');
  const overPct = totalLimit ? Math.round(((projected - totalLimit) / totalLimit) * 100) : 0;
  forecastNote.textContent = totalLimit && projected > totalLimit ? `${overPct}% above the cap at this pace` : 'At or below the cap at this pace';
  forecastNote.className = `text-[10px] font-medium ${totalLimit && projected > totalLimit ? 'text-rose-500' : 'text-emerald-600'}`;
  if (!appState.budgets.length) container.innerHTML = '<p class="text-sm text-slate-400">No budgets yet. Create one to track a monthly spending limit.</p>';
}

function renderSplitwiseView() {
  const container = document.getElementById('splitListContainer');
  container.innerHTML = '';
  let totalOwed = 0;

  appState.splits.forEach(s => {
    if (!s.settled) totalOwed += Number(s.amount);
    const item = document.createElement('div');
    item.className = "p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-[#111a2e] flex items-center justify-between gap-4";
    item.innerHTML = `
      <div class="flex items-center gap-3">
        <div class="w-9 h-9 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-600 flex items-center justify-center font-bold text-xs">
          ${escapeHtml(String(s.friend || '?').charAt(0))}
        </div>
        <div>
          <p class="font-bold text-slate-900 dark:text-white text-xs">${escapeHtml(s.friend)}</p>
          <p class="text-[11px] text-slate-400">${escapeHtml(s.desc)}</p>
        </div>
      </div>
      <div class="flex items-center gap-4">
        <span class="font-bold text-sm ${s.settled ? 'text-slate-400 line-through' : 'text-emerald-600'}">${formatMoney(s.amount)}</span>
        ${!s.settled ? `<button onclick="settleSplit('${escapeHtml(s.id)}')" class="px-2.5 py-1 bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 text-xs rounded-lg font-semibold border border-emerald-200 dark:border-emerald-800">Settle</button>` : '<span class="text-xs text-slate-400 font-semibold">Settled</span>'}
      </div>
    `;
    container.appendChild(item);
  });

  document.getElementById('splitOwedTotal').textContent = formatMoney(totalOwed);
  if (!appState.splits.length) container.innerHTML = '<p class="text-sm text-slate-400">No shared bills yet. Add one to start tracking money owed to you.</p>';
  lucide.createIcons();
}

async function settleSplit(id) {
  const item = appState.splits.find(s => s.id === id);
  if (item) {
    item.settled = true;
    saveState();
    renderSplitwiseView();
    showToast(`Settled ₹${item.amount} from ${item.friend}`);
  }
}

async function settleAllSplits() {
  appState.splits.forEach(s => s.settled = true);
  saveState();
  renderSplitwiseView();
  showToast('All debts marked settled');
}

function renderAnalyticsView() {
  const months = getMonthlySeries(6);
  const days = getRecentDailyExpenses(14);
  const currentMonthKey = `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}`;
  const currentMonthTransactions = appState.transactions.filter(tx => tx.status !== 'Pending' && String(tx.date || '').slice(0, 7) === currentMonthKey);
  const monthIncome = currentMonthTransactions.filter(tx => tx.type === 'Income').reduce((sum, tx) => sum + Number(tx.amount || 0), 0);
  const monthExpenses = currentMonthTransactions.filter(tx => tx.type === 'Expense').reduce((sum, tx) => sum + Number(tx.amount || 0), 0);
  const dayCount = Math.max(new Date().getDate(), 1);
  document.getElementById('analyticsAvgDaily').textContent = formatMoney(monthExpenses / dayCount);
  document.getElementById('analyticsSavingsRate').textContent = `${monthIncome ? Math.round(((monthIncome - monthExpenses) / monthIncome) * 100) : 0}% this month`;
  const expenseCategories = appState.categories.filter(category => !['Income', 'Transfers'].includes(category.name));
  const topCategory = [...expenseCategories].sort((a, b) => Number(b.spent || 0) - Number(a.spent || 0))[0];
  const allCategorySpend = expenseCategories.reduce((sum, category) => sum + Number(category.spent || 0), 0);
  document.getElementById('analyticsTopCategory').textContent = topCategory?.name || '—';
  document.getElementById('analyticsTopCategoryShare').textContent = topCategory && allCategorySpend
    ? `${Math.round((Number(topCategory.spent || 0) / allCategorySpend) * 100)}% of saved outflows` : 'No expense data';
  const netFlow = monthIncome - monthExpenses;
  const netFlowElement = document.getElementById('analyticsNetFlow');
  netFlowElement.textContent = `${netFlow > 0 ? '+' : ''}${formatMoney(netFlow)}`;
  netFlowElement.classList.toggle('text-rose-500', netFlow < 0);
  netFlowElement.classList.toggle('text-emerald-600', netFlow >= 0);

  const lineCtx = document.getElementById('spendingTrendsLineChart')?.getContext('2d');
  if (lineCtx) {
    if (chartInstances.analyticsLine) chartInstances.analyticsLine.destroy();
    chartInstances.analyticsLine = new Chart(lineCtx, {
      type: 'line',
      data: {
        labels: days.map(day => day.label),
        datasets: [{
          label: 'Daily expenses',
          data: days.map(day => day.amount),
          borderColor: '#3b82f6',
          backgroundColor: 'rgba(59, 130, 246, 0.08)',
          fill: true,
          tension: 0.4
        }]
      },
      options: { responsive: true, maintainAspectRatio: false }
    });
  }

  const compCtx = document.getElementById('incomeVsExpenseBarChart')?.getContext('2d');
  if (compCtx) {
    if (chartInstances.analyticsBar) chartInstances.analyticsBar.destroy();
    chartInstances.analyticsBar = new Chart(compCtx, {
      type: 'bar',
      data: {
        labels: months.map(month => month.label),
        datasets: [
          { label: 'Income', data: months.map(month => month.income), backgroundColor: '#10b981', borderRadius: 4 },
          { label: 'Expenses', data: months.map(month => month.expenses), backgroundColor: '#ef4444', borderRadius: 4 }
        ]
      },
      options: { responsive: true, maintainAspectRatio: false }
    });
  }

  const barsContainer = document.getElementById('analyticsCategoryBars');
  barsContainer.innerHTML = '';
  const categories = appState.categories.filter(category => !['Income', 'Transfers'].includes(category.name));
  const total = categories.reduce((sum, category) => sum + Number(category.spent || 0), 0);
  categories.forEach(c => {
    const pct = total ? Math.round((Number(c.spent || 0) / total) * 100) : 0;
    const div = document.createElement('div');
    div.className = "space-y-1";
    div.innerHTML = `
      <div class="flex justify-between text-xs">
        <span class="font-medium text-slate-700 dark:text-slate-300">${escapeHtml(c.name)}</span>
        <span class="font-bold text-slate-900 dark:text-white">${formatMoney(c.spent)} (${pct}%)</span>
      </div>
      <div class="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
        <div class="h-full rounded-full" style="width: ${pct}%; background-color: ${c.color}"></div>
      </div>
    `;
    barsContainer.appendChild(div);
  });
}

function renderRecurringView() {
  const container = document.getElementById('recurringListContainer');
  container.innerHTML = '';
  appState.recurring.forEach(r => {
    const item = document.createElement('div');
    item.className = "p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-[#111a2e] flex flex-col md:flex-row md:items-center justify-between gap-4";
    item.innerHTML = `
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-600 flex items-center justify-center font-bold">
          <i data-lucide="refresh-cw" class="w-5 h-5"></i>
        </div>
        <div>
          <p class="font-bold text-slate-900 dark:text-white text-sm">${escapeHtml(r.name)}</p>
          <p class="text-xs text-slate-400">${escapeHtml(r.plan || '')} &bull; ${escapeHtml(r.method || '')}</p>
        </div>
      </div>
      <div class="flex items-center gap-6 text-xs">
        <div>
          <span class="text-slate-400 text-[10px] uppercase">Amount</span>
          <p class="font-bold text-slate-900 dark:text-white text-sm">${formatMoney(r.amount)}</p>
        </div>
        <div>
          <span class="text-slate-400 text-[10px] uppercase">Next Date</span>
          <p class="font-semibold text-slate-800 dark:text-slate-200">${escapeHtml(r.nextDate)}</p>
        </div>
      </div>
    `;
    container.appendChild(item);
  });
  if (!appState.recurring.length) container.innerHTML = '<p class="text-sm text-slate-400">No recurring entries yet. Add a subscription or bill due date.</p>';
  lucide.createIcons();
}

function renderCategoriesView() {
  const container = document.getElementById('categoriesGridContainer');
  container.innerHTML = '';
  appState.categories.forEach(c => {
    const card = document.createElement('div');
    card.className = "bg-white dark:bg-[#111a2e] p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm";
    card.innerHTML = `
      <div class="flex items-center justify-between mb-3">
        <span class="w-8 h-8 rounded-xl flex items-center justify-center" style="background-color: ${c.color}20; color: ${c.color}">
          <i data-lucide="${c.icon || 'tag'}" class="w-4 h-4"></i>
        </span>
      </div>
      <h4 class="font-bold text-slate-900 dark:text-white text-sm">${escapeHtml(c.name)}</h4>
      <p class="text-[11px] text-slate-400 mt-0.5">${c.transactions} records</p>
      <div class="mt-3 pt-2 border-t border-slate-100 dark:border-slate-800 flex justify-between text-xs">
        <span class="text-slate-400">Total Outflow</span>
        <span class="font-bold text-slate-900 dark:text-white">${formatMoney(c.spent)}</span>
      </div>
    `;
    container.appendChild(card);
  });
  if (!appState.categories.length) container.innerHTML = '<p class="text-sm text-slate-400">No categories yet. Add one to classify transactions.</p>';
  lucide.createIcons();
}

function openSmsParserModal() {
  document.getElementById('smsParserModal').classList.remove('hidden');
}

function closeSmsParserModal() {
  document.getElementById('smsParserModal').classList.add('hidden');
}

function loadSampleSms(type) {
  const input = document.getElementById('smsInputText');
  if (type === 1) {
    input.value = "Sent Rs.450.00 from HDFC Bank AC **4242 to SWIGGY on 01-10-26 via UPI Ref 83948123.";
  } else {
    input.value = "Your A/C **4242 is credited by Rs.85000.00 on 30-09-26 by Salary Tech Corp. Balance Rs.124580.";
  }
}

async function parseSmsAction() {
  const txt = document.getElementById('smsInputText').value;
  if (!txt.trim()) return showToast('Paste a bank message first');

  const amtMatch = txt.match(/Rs\.?\s*([\d,]+(\.\d+)?)/i);
  if (!amtMatch) return showToast('No amount was found in that message');
  const isCredit = /credit|credited/i.test(txt);
  const isSwiggy = /swiggy|zomato/i.test(txt);
  const amount = parseFloat(amtMatch[1].replace(/,/g, ''));
  const merchantMatch = isCredit ? txt.match(/\bby\s+(.+?)(?:\.|\s+Balance\b|$)/i) : txt.match(/\bto\s+(.+?)(?:\s+on\b|\s+via\b|\s+UPI\b|$)/i);
  const merchant = merchantMatch ? merchantMatch[1].trim().replace(/[.\s]+$/, '') : (isSwiggy ? 'Swiggy Food' : (isCredit ? 'Income' : 'Bank transaction'));
  const category = isSwiggy ? 'Food & Dining' : (isCredit ? 'Income' : 'Other');
  const type = isCredit ? 'Income' : 'Expense';
  const dateMatch = txt.match(/\b(\d{2})-(\d{2})-(\d{2,4})\b/);
  let date = '';
  if (dateMatch) {
    const year = dateMatch[3].length === 2 ? `20${dateMatch[3]}` : dateMatch[3];
    date = `${year}-${dateMatch[2]}-${dateMatch[1]}`;
  }
  if (!date) return showToast('No supported date was found in that message');
  const [year, month, day] = date.split('-').map(Number);
  const parsedDate = new Date(Date.UTC(year, month - 1, day));
  if (parsedDate.getUTCFullYear() !== year || parsedDate.getUTCMonth() !== month - 1 || parsedDate.getUTCDate() !== day) {
    return showToast('The message contains an invalid date');
  }
  const transaction = {
    id: 'tx-' + Date.now(), merchant, category, date,
    method: /\bUPI\b/i.test(txt) ? 'Google Pay / UPI' : 'HDFC Salary Account',
    amount, type, status: 'Completed', notes: 'Added from pasted bank message', accountEffect: true
  };
  if (!confirm(`Add this ${type.toLowerCase()}?\n${merchant} — ${formatMoney(amount)}\nDate: ${date}\nAccount: ${transaction.method}`)) return;
  appState.transactions.unshift(transaction);
  const account = appState.accounts.find(item => item.name === transaction.method);
  if (account) account.balance += type === 'Income' ? amount : -amount;
  saveState();
  closeSmsParserModal();
  renderAllViews();
  showToast(`Parsed & Added: ${formatMoney(amount)} for ${merchant}`);
}

function simulateOcrUpload() {
  document.getElementById('modalAmount').value = 840;
  document.getElementById('modalMerchant').value = 'Sample receipt purchase';
  document.getElementById('modalCategory').value = 'Food & Dining';
  showToast('Sample receipt values filled in; OCR is not connected');
}

function openTransferModal() {
  document.getElementById('transferModal').classList.remove('hidden');
}

function closeTransferModal() {
  document.getElementById('transferModal').classList.add('hidden');
}

async function handleTransferSubmit(e) {
  e.preventDefault();
  const amount = parseFloat(document.getElementById('transferAmount').value);
  const from = document.getElementById('transferFrom').value;
  const to = document.getElementById('transferTo').value;
  const note = document.getElementById('transferNote').value;
  if (!Number.isFinite(amount) || amount <= 0) return showToast('Enter a valid transfer amount');
  if (from === to) return showToast('Choose two different accounts');

  const transaction = {
    id: 'tx-' + Date.now(), merchant: `Transfer: ${from} → ${to}`, category: 'Transfers',
    date: localDateString(), method: from, toMethod: to, amount,
    type: 'Transfer', status: 'Completed', notes: note || 'Self transfer between accounts', accountEffect: true
  };
  appState.transactions.unshift({ ...transaction, fromAccount: from, toAccount: to, accountEffect: true });
  const fromAccount = appState.accounts.find(account => account.name === from);
  const toAccount = appState.accounts.find(account => account.name === to);
  if (fromAccount) fromAccount.balance -= amount;
  if (toAccount) toAccount.balance += amount;

  saveState();
  closeTransferModal();
  renderAllViews();
  showToast(`Transferred ${formatMoney(amount)} successfully`);
}

function openExpenseModal() {
  document.getElementById('expenseForm').reset();
  populateExpenseOptions();
  document.getElementById('modalDate').value = localDateString();
  setExpenseType('Expense');
  document.getElementById('expenseModal').classList.remove('hidden');
}

function closeExpenseModal() {
  document.getElementById('expenseModal').classList.add('hidden');
}

function setExpenseType(t) {
  currentEditingExpenseType = t;
  const bE = document.getElementById('btnTypeExpense');
  const bI = document.getElementById('btnTypeIncome');
  if (t === 'Expense') {
    bE.className = "py-1.5 rounded-lg text-xs font-semibold text-rose-600 bg-white dark:bg-slate-700 shadow-sm";
    bI.className = "py-1.5 rounded-lg text-xs font-medium text-slate-500";
  } else {
    bI.className = "py-1.5 rounded-lg text-xs font-semibold text-emerald-600 bg-white dark:bg-slate-700 shadow-sm";
    bE.className = "py-1.5 rounded-lg text-xs font-medium text-slate-500";
  }
}

async function handleSaveExpense(e) {
  e.preventDefault();
  const amount = parseFloat(document.getElementById('modalAmount').value);
  const merchant = document.getElementById('modalMerchant').value;
  const category = document.getElementById('modalCategory').value;
  const date = document.getElementById('modalDate').value;
  const method = document.getElementById('modalPaymentMethod').value;
  if (!Number.isFinite(amount) || amount <= 0) return showToast('Enter a valid amount');

  const transaction = {
    id: 'tx-' + Date.now(),
    merchant,
    category,
    date,
    method,
    amount,
    type: currentEditingExpenseType,
    status: 'Completed',
    notes: '',
    accountEffect: true
  };
  appState.transactions.unshift(transaction);
  const account = appState.accounts.find(item => item.name === method);
  if (account) account.balance += currentEditingExpenseType === 'Income' ? amount : -amount;

  saveState();
  closeExpenseModal();
  renderAllViews();
  showToast('Transaction saved');
}

async function deleteTransaction(id) {
  const removed = appState.transactions.find(transaction => String(transaction.id) === String(id));
  if (removed?.accountEffect && removed.type === 'Transfer') {
    const from = appState.accounts.find(account => account.name === removed.fromAccount);
    const to = appState.accounts.find(account => account.name === removed.toAccount);
    if (from) from.balance += Number(removed.amount);
    if (to) to.balance -= Number(removed.amount);
  } else if (removed?.accountEffect) {
    const account = appState.accounts.find(item => item.name === removed.method);
    if (account) account.balance += removed.type === 'Income' ? -Number(removed.amount) : Number(removed.amount);
  }
  appState.transactions = appState.transactions.filter(t => String(t.id) !== String(id));
  saveState();
  renderAllViews();
  showToast('Transaction removed');
}

function openSplitModal() {
  document.getElementById('splitModal').classList.remove('hidden');
}

function closeSplitModal() {
  document.getElementById('splitModal').classList.add('hidden');
}

async function handleSplitSubmit(e) {
  e.preventDefault();
  const desc = document.getElementById('splitDesc').value;
  const friend = document.getElementById('splitFriend').value;
  const amount = parseFloat(document.getElementById('splitAmount').value);
  if (!desc.trim() || !friend.trim() || !Number.isFinite(amount) || amount <= 0) return showToast('Enter a description, friend, and positive amount');

  const split = {
    id: 'sp-' + Date.now(),
    friend,
    desc,
    amount,
    settled: false
  };
  appState.splits.unshift(split);

  saveState();
  closeSplitModal();
  renderSplitwiseView();
  showToast(`Logged ₹${amount} debt with ${friend}`);
}

function generatePDFStatement() {
  if (typeof html2pdf !== 'function') return showToast('PDF export library did not load. Check the internet connection and retry.');
  const element = document.getElementById('printableTransactionArea');
  const opt = {
    margin: 0.5,
    filename: `ExpenseFlow_Statement_${localDateString()}.pdf`,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
  };
  showToast('Rendering PDF statement...');
  html2pdf().set(opt).from(element).save().then(() => showToast('PDF statement downloaded'));
}

function exportToCSV() {
  const csvCell = value => {
    let text = String(value ?? '');
    if (/^[=+@\-\t\r]/.test(text)) text = `'${text}`;
    return `"${text.replace(/"/g, '""')}"`;
  };
  const rows = [['ID', 'Merchant', 'Category', 'Date', 'Method', 'Amount', 'Type', 'Status', 'Notes']];
  appState.transactions.forEach(t => rows.push([t.id, t.merchant, t.category, t.date, t.method, t.amount, t.type, t.status, t.notes]));
  const csv = rows.map(row => row.map(csvCell).join(',')).join('\r\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `ExpenseFlow_Transactions.csv`;
  a.click();
  showToast('CSV downloaded');
}

function showToast(msg) {
  const toast = document.getElementById('toastMessage');
  document.getElementById('toastText').textContent = msg;
  toast.classList.remove('translate-y-24', 'opacity-0');
  setTimeout(() => { toast.classList.add('translate-y-24', 'opacity-0'); }, 2600);
}

function handleGlobalSearch(q) {
  if (!q) return;
  currentTxFilter.search = q.toLowerCase();
  switchView('transactions');
  const input = document.getElementById('txTableSearch');
  if (input) input.value = q;
  filterTransactions();
}

window.addEventListener('keydown', (e) => {
  if (e.key === 'n' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
    e.preventDefault();
    openExpenseModal();
  } else if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
    e.preventDefault();
    document.getElementById('globalSearch')?.focus();
  } else if (e.key === 'Escape') {
    closeExpenseModal();
    closeSmsParserModal();
    closeTransferModal();
    closeSplitModal();
  }
});

window.onload = function() {
  loadState();
  document.getElementById('currentDateDisplay').textContent = new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  populateExpenseOptions();
  renderDashboard();
  lucide.createIcons();
};
