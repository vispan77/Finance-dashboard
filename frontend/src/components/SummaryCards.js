import React from 'react';
import { useApp } from '../context/AppContext';
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import { motion } from 'framer-motion';

const SummaryCards = () => {
  const { summary, theme } = useApp();

  const cards = [
    {
      title: 'Total Balance',
      amount: summary.balance,
      icon: Wallet,
      color: theme === 'light' ? '#3E5743' : '#D4E1C9',
      testId: 'summary-balance'
    },
    {
      title: 'Total Income',
      amount: summary.income,
      icon: TrendingUp,
      color: theme === 'light' ? '#2E7D32' : '#4CAF50',
      testId: 'summary-income'
    },
    {
      title: 'Total Expenses',
      amount: summary.expenses,
      icon: TrendingDown,
      color: theme === 'light' ? '#C62828' : '#EF5350',
      testId: 'summary-expenses'
    }
  ];

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {cards.map((card, index) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          whileHover={{ y: -4, transition: { duration: 0.2 } }}
          data-testid={card.testId}
          className="rounded-xl border p-6 shadow-sm transition-all duration-200"
          style={{
            backgroundColor: theme === 'light' ? '#FFFFFF' : '#1A1E1B',
            borderColor: theme === 'light' ? '#E2E5E0' : '#2C352E'
          }}
        >
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <p className="text-sm mb-2" style={{
                fontFamily: 'IBM Plex Sans, sans-serif',
                color: theme === 'light' ? '#5C665D' : '#A3B19B'
              }}>
                {card.title}
              </p>
              <h3 className="text-3xl tracking-tight" style={{
                fontFamily: 'Manrope, sans-serif',
                fontWeight: 700,
                color: theme === 'light' ? '#1A1D1A' : '#F7F8F6'
              }}>
                {formatCurrency(card.amount)}
              </h3>
            </div>
            <div className="p-3 rounded-xl" style={{
              backgroundColor: theme === 'light' ? '#F7F8F6' : '#2C352E'
            }}>
              <card.icon className="w-6 h-6" style={{ color: card.color }} />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default SummaryCards;