import React from 'react';
import { useApp } from '../context/AppContext';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';

const IncomeExpenseChart = () => {
  const { transactions, theme } = useApp();

  // Calculate income and expense by month
  const chartData = React.useMemo(() => {
    const monthlyData = {};
    
    transactions.forEach(txn => {
      const date = new Date(txn.date);
      const monthKey = date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
      
      if (!monthlyData[monthKey]) {
        monthlyData[monthKey] = { month: monthKey, income: 0, expense: 0, date: date.getTime() };
      }
      
      if (txn.type === 'income') {
        monthlyData[monthKey].income += txn.amount;
      } else {
        monthlyData[monthKey].expense += txn.amount;
      }
    });

    return Object.values(monthlyData)
      .sort((a, b) => a.date - b.date)
      .map(item => ({
        month: item.month,
        income: Math.round(item.income),
        expense: Math.round(item.expense)
      }));
  }, [transactions]);

  const chartColors = theme === 'light' 
    ? { income: '#2E7D32', expense: '#C62828' }
    : { income: '#4CAF50', expense: '#EF5350' };

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="rounded-lg p-3 shadow-lg border" style={{
          backgroundColor: theme === 'light' ? '#FFFFFF' : '#1A1E1B',
          borderColor: theme === 'light' ? '#E2E5E0' : '#2C352E'
        }}>
          <p className="text-sm mb-2" style={{
            fontFamily: 'IBM Plex Sans, sans-serif',
            color: theme === 'light' ? '#5C665D' : '#A3B19B'
          }}>
            {payload[0].payload.month}
          </p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm" style={{
              fontFamily: 'Manrope, sans-serif',
              fontWeight: 600,
              color: entry.color
            }}>
              {entry.name}: ${entry.value.toLocaleString()}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      data-testid="income-expense-chart"
      className="rounded-xl border p-4 md:p-6 shadow-sm"
      style={{
        backgroundColor: theme === 'light' ? '#FFFFFF' : '#1A1E1B',
        borderColor: theme === 'light' ? '#E2E5E0' : '#2C352E'
      }}
    >
      <h3 className="text-lg md:text-xl mb-4" style={{
        fontFamily: 'Manrope, sans-serif',
        fontWeight: 600,
        color: theme === 'light' ? '#1A1D1A' : '#F7F8F6'
      }}>
        Income vs Expenses
      </h3>
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={chartData}>
          <CartesianGrid 
            strokeDasharray="3 3" 
            stroke={theme === 'light' ? '#E2E5E0' : '#2C352E'}
            vertical={false}
          />
          <XAxis 
            dataKey="month" 
            stroke={theme === 'light' ? '#5C665D' : '#A3B19B'}
            style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '12px' }}
          />
          <YAxis 
            stroke={theme === 'light' ? '#5C665D' : '#A3B19B'}
            style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '12px' }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend 
            wrapperStyle={{
              fontFamily: 'IBM Plex Sans, sans-serif',
              fontSize: '12px'
            }}
          />
          <Line 
            type="monotone" 
            dataKey="income" 
            stroke={chartColors.income}
            strokeWidth={2}
            dot={{ fill: chartColors.income, r: 4 }}
            name="Income"
          />
          <Line 
            type="monotone" 
            dataKey="expense" 
            stroke={chartColors.expense}
            strokeWidth={2}
            dot={{ fill: chartColors.expense, r: 4 }}
            name="Expenses"
          />
        </LineChart>
      </ResponsiveContainer>
    </motion.div>
  );
};

export default IncomeExpenseChart;