import React from 'react';
import { useApp } from '../context/AppContext';
import InsightsSection from '../components/InsightsSection';
import { motion } from 'framer-motion';

const InsightsPage = () => {
  const { theme, transactions, spendingByCategory } = useApp();

  // Calculate additional insights for this page
  const totalTransactions = transactions.length;
  const incomeTransactions = transactions.filter(t => t.type === 'income').length;
  const expenseTransactions = transactions.filter(t => t.type === 'expense').length;
  
  const avgIncome = incomeTransactions > 0
    ? Math.round(transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0) / incomeTransactions)
    : 0;
  
  const avgExpense = expenseTransactions > 0
    ? Math.round(transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0) / expenseTransactions)
    : 0;

  // Get top 3 spending categories
  const topCategories = spendingByCategory.slice(0, 3);

  return (
    <div className="p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Page Header */}
        <div className="mb-8">
          <h2 className="text-3xl tracking-tight mb-2" style={{
            fontFamily: 'Manrope, sans-serif',
            fontWeight: 700,
            color: theme === 'light' ? '#1A1D1A' : '#F7F8F6'
          }}>
            Insights
          </h2>
          <p className="text-base" style={{
            fontFamily: 'IBM Plex Sans, sans-serif',
            color: theme === 'light' ? '#5C665D' : '#A3B19B'
          }}>
            Understand your spending patterns and financial habits
          </p>
        </div>

        {/* Main Insights */}
        <InsightsSection />

        {/* Additional Statistics */}
        <div className="mt-6">
          <h3 className="text-2xl mb-4" style={{
            fontFamily: 'Manrope, sans-serif',
            fontWeight: 600,
            color: theme === 'light' ? '#1A1D1A' : '#F7F8F6'
          }}>
            Statistics
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Total Transactions */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="rounded-xl border p-6 shadow-sm"
              style={{
                backgroundColor: theme === 'light' ? '#FFFFFF' : '#1A1E1B',
                borderColor: theme === 'light' ? '#E2E5E0' : '#2C352E'
              }}
            >
              <p className="text-sm mb-2" style={{
                fontFamily: 'IBM Plex Sans, sans-serif',
                color: theme === 'light' ? '#5C665D' : '#A3B19B'
              }}>
                Total Transactions
              </p>
              <h4 className="text-3xl" style={{
                fontFamily: 'Manrope, sans-serif',
                fontWeight: 700,
                color: theme === 'light' ? '#1A1D1A' : '#F7F8F6'
              }}>
                {totalTransactions}
              </h4>
            </motion.div>

            {/* Income Transactions */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="rounded-xl border p-6 shadow-sm"
              style={{
                backgroundColor: theme === 'light' ? '#FFFFFF' : '#1A1E1B',
                borderColor: theme === 'light' ? '#E2E5E0' : '#2C352E'
              }}
            >
              <p className="text-sm mb-2" style={{
                fontFamily: 'IBM Plex Sans, sans-serif',
                color: theme === 'light' ? '#5C665D' : '#A3B19B'
              }}>
                Avg. Income
              </p>
              <h4 className="text-3xl" style={{
                fontFamily: 'Manrope, sans-serif',
                fontWeight: 700,
                color: theme === 'light' ? '#2E7D32' : '#4CAF50'
              }}>
                ${avgIncome.toLocaleString()}
              </h4>
            </motion.div>

            {/* Expense Transactions */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="rounded-xl border p-6 shadow-sm"
              style={{
                backgroundColor: theme === 'light' ? '#FFFFFF' : '#1A1E1B',
                borderColor: theme === 'light' ? '#E2E5E0' : '#2C352E'
              }}
            >
              <p className="text-sm mb-2" style={{
                fontFamily: 'IBM Plex Sans, sans-serif',
                color: theme === 'light' ? '#5C665D' : '#A3B19B'
              }}>
                Avg. Expense
              </p>
              <h4 className="text-3xl" style={{
                fontFamily: 'Manrope, sans-serif',
                fontWeight: 700,
                color: theme === 'light' ? '#C62828' : '#EF5350'
              }}>
                ${avgExpense.toLocaleString()}
              </h4>
            </motion.div>

            {/* Categories */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="rounded-xl border p-6 shadow-sm"
              style={{
                backgroundColor: theme === 'light' ? '#FFFFFF' : '#1A1E1B',
                borderColor: theme === 'light' ? '#E2E5E0' : '#2C352E'
              }}
            >
              <p className="text-sm mb-2" style={{
                fontFamily: 'IBM Plex Sans, sans-serif',
                color: theme === 'light' ? '#5C665D' : '#A3B19B'
              }}>
                Unique Categories
              </p>
              <h4 className="text-3xl" style={{
                fontFamily: 'Manrope, sans-serif',
                fontWeight: 700,
                color: theme === 'light' ? '#1A1D1A' : '#F7F8F6'
              }}>
                {spendingByCategory.length}
              </h4>
            </motion.div>
          </div>
        </div>

        {/* Top Spending Categories */}
        <div className="mt-6">
          <h3 className="text-2xl mb-4" style={{
            fontFamily: 'Manrope, sans-serif',
            fontWeight: 600,
            color: theme === 'light' ? '#1A1D1A' : '#F7F8F6'
          }}>
            Top Spending Categories
          </h3>
          <div className="space-y-4">
            {topCategories.map((category, index) => {
              const percentage = spendingByCategory.length > 0
                ? Math.round((category.amount / spendingByCategory.reduce((sum, c) => sum + c.amount, 0)) * 100)
                : 0;
              
              return (
                <motion.div
                  key={category.category}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                  className="rounded-xl border p-6 shadow-sm"
                  style={{
                    backgroundColor: theme === 'light' ? '#FFFFFF' : '#1A1E1B',
                    borderColor: theme === 'light' ? '#E2E5E0' : '#2C352E'
                  }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span style={{
                      fontFamily: 'IBM Plex Sans, sans-serif',
                      fontWeight: 600,
                      color: theme === 'light' ? '#1A1D1A' : '#F7F8F6'
                    }}>
                      {category.category}
                    </span>
                    <span style={{
                      fontFamily: 'Manrope, sans-serif',
                      fontWeight: 700,
                      color: theme === 'light' ? '#1A1D1A' : '#F7F8F6'
                    }}>
                      ${category.amount.toLocaleString()}
                    </span>
                  </div>
                  <div className="w-full rounded-full h-2" style={{
                    backgroundColor: theme === 'light' ? '#E2E5E0' : '#2C352E'
                  }}>
                    <div
                      className="h-2 rounded-full transition-all duration-500"
                      style={{
                        width: `${percentage}%`,
                        backgroundColor: theme === 'light' ? '#3E5743' : '#D4E1C9'
                      }}
                    />
                  </div>
                  <p className="text-xs mt-2" style={{
                    fontFamily: 'IBM Plex Sans, sans-serif',
                    color: theme === 'light' ? '#5C665D' : '#A3B19B'
                  }}>
                    {percentage}% of total expenses
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default InsightsPage;