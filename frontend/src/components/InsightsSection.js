import React from 'react';
import { useApp } from '../context/AppContext';
import { TrendingUp, Calendar, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const InsightsSection = () => {
  const { transactions, spendingByCategory, theme } = useApp();

  // Calculate insights
  const highestSpendingCategory = spendingByCategory.length > 0 
    ? spendingByCategory[0] 
    : { category: 'N/A', amount: 0 };

  // Monthly comparison (current month vs previous month)
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();
  
  const currentMonthExpenses = transactions
    .filter(t => {
      const date = new Date(t.date);
      return t.type === 'expense' && 
             date.getMonth() === currentMonth && 
             date.getFullYear() === currentYear;
    })
    .reduce((sum, t) => sum + t.amount, 0);

  const previousMonth = currentMonth === 0 ? 11 : currentMonth - 1;
  const previousYear = currentMonth === 0 ? currentYear - 1 : currentYear;
  
  const previousMonthExpenses = transactions
    .filter(t => {
      const date = new Date(t.date);
      return t.type === 'expense' && 
             date.getMonth() === previousMonth && 
             date.getFullYear() === previousYear;
    })
    .reduce((sum, t) => sum + t.amount, 0);

  const monthlyChange = previousMonthExpenses > 0
    ? ((currentMonthExpenses - previousMonthExpenses) / previousMonthExpenses * 100).toFixed(1)
    : 0;

  // Average transaction size
  const avgExpense = transactions.filter(t => t.type === 'expense').length > 0
    ? (transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0) / 
       transactions.filter(t => t.type === 'expense').length).toFixed(0)
    : 0;

  const insights = [
    {
      icon: TrendingUp,
      title: 'Highest Spending',
      value: highestSpendingCategory.category,
      detail: `$${highestSpendingCategory.amount.toLocaleString()} total`,
      testId: 'insight-highest-spending'
    },
    {
      icon: Calendar,
      title: 'Monthly Comparison',
      value: `${monthlyChange > 0 ? '+' : ''}${monthlyChange}%`,
      detail: `vs. last month`,
      testId: 'insight-monthly-comparison'
    },
    {
      icon: AlertCircle,
      title: 'Avg. Expense',
      value: `$${avgExpense}`,
      detail: 'per transaction',
      testId: 'insight-avg-expense'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      className="mt-6"
    >
      <h3 className="text-2xl mb-4" style={{
        fontFamily: 'Manrope, sans-serif',
        fontWeight: 600,
        color: theme === 'light' ? '#1A1D1A' : '#F7F8F6'
      }}>
        Insights
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {insights.map((insight, index) => (
          <motion.div
            key={insight.title}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
            whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
            data-testid={insight.testId}
            className="rounded-xl border p-6 shadow-sm"
            style={{
              backgroundColor: theme === 'light' ? '#FFFFFF' : '#1A1E1B',
              borderColor: theme === 'light' ? '#E2E5E0' : '#2C352E'
            }}
          >
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl" style={{
                backgroundColor: theme === 'light' ? '#F7F8F6' : '#2C352E'
              }}>
                <insight.icon className="w-5 h-5" style={{
                  color: theme === 'light' ? '#3E5743' : '#D4E1C9'
                }} />
              </div>
              <div>
                <p className="text-sm mb-1" style={{
                  fontFamily: 'IBM Plex Sans, sans-serif',
                  color: theme === 'light' ? '#5C665D' : '#A3B19B'
                }}>
                  {insight.title}
                </p>
                <h4 className="text-2xl mb-1" style={{
                  fontFamily: 'Manrope, sans-serif',
                  fontWeight: 700,
                  color: theme === 'light' ? '#1A1D1A' : '#F7F8F6'
                }}>
                  {insight.value}
                </h4>
                <p className="text-xs" style={{
                  fontFamily: 'IBM Plex Sans, sans-serif',
                  color: theme === 'light' ? '#5C665D' : '#A3B19B'
                }}>
                  {insight.detail}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default InsightsSection;