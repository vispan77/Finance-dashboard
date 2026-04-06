import React from 'react';
import { useApp } from '../context/AppContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';

const CategoryBarChart = () => {
  const { spendingByCategory, theme } = useApp();

  const topCategories = spendingByCategory.slice(0, 6);

  const chartColor = theme === 'light' ? '#3E5743' : '#D4E1C9';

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
            {payload[0].payload.category}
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
      transition={{ duration: 0.5, delay: 0.6 }}
      data-testid="category-bar-chart"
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
        Top Categories
      </h3>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={topCategories}>
          <CartesianGrid 
            strokeDasharray="3 3" 
            stroke={theme === 'light' ? '#E2E5E0' : '#2C352E'}
            vertical={false}
          />
          <XAxis 
            dataKey="category" 
            stroke={theme === 'light' ? '#5C665D' : '#A3B19B'}
            style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '11px' }}
            angle={-45}
            textAnchor="end"
            height={80}
          />
          <YAxis 
            stroke={theme === 'light' ? '#5C665D' : '#A3B19B'}
            style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '12px' }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar 
            dataKey="amount" 
            fill={chartColor}
            radius={[8, 8, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  );
};

export default CategoryBarChart;