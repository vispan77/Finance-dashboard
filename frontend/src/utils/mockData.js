// Generate realistic mock financial data

const CATEGORIES = [
  'Groceries',
  'Rent',
  'Utilities',
  'Transportation',
  'Entertainment',
  'Healthcare',
  'Shopping',
  'Dining',
  'Salary',
  'Freelance',
  'Investment',
  'Gift'
];

const EXPENSE_CATEGORIES = ['Groceries', 'Rent', 'Utilities', 'Transportation', 'Entertainment', 'Healthcare', 'Shopping', 'Dining'];
const INCOME_CATEGORIES = ['Salary', 'Freelance', 'Investment', 'Gift'];

export const generateMockTransactions = (count = 50) => {
  const transactions = [];
  const today = new Date();

  for (let i = 0; i < count; i++) {
    const daysAgo = Math.floor(Math.random() * 90); // Last 90 days
    const date = new Date(today);
    date.setDate(date.getDate() - daysAgo);
    
    const isIncome = Math.random() > 0.7; // 30% income, 70% expense
    const type = isIncome ? 'income' : 'expense';
    const category = isIncome 
      ? INCOME_CATEGORIES[Math.floor(Math.random() * INCOME_CATEGORIES.length)]
      : EXPENSE_CATEGORIES[Math.floor(Math.random() * EXPENSE_CATEGORIES.length)];
    
    let amount;
    if (isIncome) {
      amount = Math.floor(Math.random() * 4000) + 1000; // $1000-$5000
    } else {
      amount = Math.floor(Math.random() * 500) + 10; // $10-$510
    }

    transactions.push({
      id: `txn-${Date.now()}-${i}-${Math.random().toString(36).substr(2, 9)}`,
      date: date.toISOString().split('T')[0],
      amount,
      category,
      type,
      description: `${category} transaction`,
      timestamp: date.getTime()
    });
  }

  return transactions.sort((a, b) => b.timestamp - a.timestamp);
};

export const calculateSummary = (transactions) => {
  const income = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const expenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const balance = income - expenses;

  return { income, expenses, balance };
};

export const calculateBalanceHistory = (transactions) => {
  if (transactions.length === 0) return [];

  // Group by date and calculate cumulative balance
  const sortedTransactions = [...transactions].sort((a, b) => 
    new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  let runningBalance = 0;
  const balanceByDate = {};

  sortedTransactions.forEach(txn => {
    const amount = txn.type === 'income' ? txn.amount : -txn.amount;
    runningBalance += amount;
    balanceByDate[txn.date] = runningBalance;
  });

  // Convert to array format for Recharts
  const history = Object.entries(balanceByDate).map(([date, balance]) => ({
    date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    balance: Math.round(balance),
    fullDate: date
  }));

  return history;
};

export const calculateSpendingByCategory = (transactions) => {
  const expenses = transactions.filter(t => t.type === 'expense');
  const categoryTotals = {};

  expenses.forEach(txn => {
    if (!categoryTotals[txn.category]) {
      categoryTotals[txn.category] = 0;
    }
    categoryTotals[txn.category] += txn.amount;
  });

  const spending = Object.entries(categoryTotals)
    .map(([category, amount]) => ({
      category,
      amount: Math.round(amount)
    }))
    .sort((a, b) => b.amount - a.amount);

  return spending;
};

export const exportToCSV = (transactions) => {
  const headers = ['Date', 'Type', 'Category', 'Amount', 'Description'];
  const rows = transactions.map(t => [
    t.date,
    t.type,
    t.category,
    t.amount,
    t.description || ''
  ]);

  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.join(','))
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `transactions-${new Date().toISOString().split('T')[0]}.csv`;
  link.click();
  window.URL.revokeObjectURL(url);
};

export const exportToJSON = (transactions) => {
  const jsonContent = JSON.stringify(transactions, null, 2);
  const blob = new Blob([jsonContent], { type: 'application/json' });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `transactions-${new Date().toISOString().split('T')[0]}.json`;
  link.click();
  window.URL.revokeObjectURL(url);
};