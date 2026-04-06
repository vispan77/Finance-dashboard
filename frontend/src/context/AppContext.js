import React, { createContext, useContext, useState, useEffect } from 'react';
import { generateMockTransactions, calculateSummary, calculateBalanceHistory, calculateSpendingByCategory } from '../utils/mockData';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [transactions, setTransactions] = useState([]);
  const [role, setRole] = useState('admin'); // 'viewer' or 'admin'
  const [theme, setTheme] = useState('dark');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all'); // 'all', 'income', 'expense'
  const [sortBy, setSortBy] = useState('date'); // 'date', 'amount', 'category'
  const [sortOrder, setSortOrder] = useState('desc'); // 'asc', 'desc'
  const [advancedFilters, setAdvancedFilters] = useState({
    startDate: '',
    endDate: '',
    category: 'All',
    minAmount: '',
    maxAmount: '',
    type: 'all'
  });

  // Initialize data from localStorage or generate mock data
  useEffect(() => {
    const savedTransactions = localStorage.getItem('transactions');
    const savedRole = localStorage.getItem('role');
    const savedTheme = localStorage.getItem('theme');

    if (savedTransactions) {
      setTransactions(JSON.parse(savedTransactions));
    } else {
      const mockData = generateMockTransactions(50);
      setTransactions(mockData);
      localStorage.setItem('transactions', JSON.stringify(mockData));
    }

    if (savedRole) setRole(savedRole);
    if (savedTheme) setTheme(savedTheme);
  }, []);

  // Persist to localStorage
  useEffect(() => {
    if (transactions.length > 0) {
      localStorage.setItem('transactions', JSON.stringify(transactions));
    }
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('role', role);
  }, [role]);

  useEffect(() => {
    localStorage.setItem('theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const addTransaction = (transaction) => {
    const newTransaction = {
      ...transaction,
      id: `txn-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      date: transaction.date || new Date().toISOString().split('T')[0]
    };
    setTransactions([newTransaction, ...transactions]);
  };

  const updateTransaction = (id, updatedData) => {
    setTransactions(transactions.map(txn => 
      txn.id === id ? { ...txn, ...updatedData } : txn
    ));
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(txn => txn.id !== id));
  };

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  const summary = calculateSummary(transactions);
  const balanceHistory = calculateBalanceHistory(transactions);
  const spendingByCategory = calculateSpendingByCategory(transactions);

  const value = {
    transactions,
    setTransactions,
    role,
    setRole,
    theme,
    toggleTheme,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    searchQuery,
    setSearchQuery,
    filterType,
    setFilterType,
    sortBy,
    setSortBy,
    sortOrder,
    setSortOrder,
    advancedFilters,
    setAdvancedFilters,
    summary,
    balanceHistory,
    spendingByCategory
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};