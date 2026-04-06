import React from 'react';
import { useApp } from '../context/AppContext';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { motion } from 'framer-motion';

const SpendingBreakdownChart = () => {
  const { spendingByCategory, theme } = useApp();

  const chartColors = theme === 'light' 
    ? ['#3E5743', '#A3B19B', '#D1C7B7', '#8D6E63', '#D4E1C9', '#5C665D', '#BCAAA4', '#8D9A85']
    : ['#D4E1C9', '#8D9A85', '#5C665D', '#BCAAA4', '#3E5743', '#A3B19B', '#D1C7B7', '#8D6E63'];

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="rounded-lg p-3 shadow-lg border" style={{
          backgroundColor: theme === 'light' ? '#FFFFFF' : '#1A1E1B',
          borderColor: theme === 'light' ? '#E2E5E0' : '#2C352E'
        }}>
          <p className="text-sm" style={{
            fontFamily: 'IBM Plex Sans, sans-serif',
            color: theme === 'light' ? '#5C665D' : '#A3B19B'
          }}>
            {payload[0].name}
          </p>
          <p className="text-lg font-bold" style={{
            fontFamily: 'Manrope, sans-serif',
            color: theme === 'light' ? '#1A1D1A' : '#F7F8F6'
          }}>
            ${payload[0].value.toLocaleString()}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      data-testid="spending-breakdown-chart"
      className="rounded-xl border p-6 shadow-sm"
      style={{
        backgroundColor: theme === 'light' ? '#FFFFFF' : '#1A1E1B',
        borderColor: theme === 'light' ? '#E2E5E0' : '#2C352E'
      }}
    >
      <h3 className="text-xl mb-4" style={{
        fontFamily: 'Manrope, sans-serif',
        fontWeight: 600,
        color: theme === 'light' ? '#1A1D1A' : '#F7F8F6'
      }}>
        Spending Breakdown
      </h3>
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie
            data={spendingByCategory}
            dataKey="amount"
            nameKey="category"
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            paddingAngle={2}
          >
            {spendingByCategory.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={chartColors[index % chartColors.length]} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend 
            wrapperStyle={{
              fontFamily: 'IBM Plex Sans, sans-serif',
              fontSize: '12px',
              color: theme === 'light' ? '#5C665D' : '#A3B19B'
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </motion.div>
  );
};

export default SpendingBreakdownChart;