import React from 'react';
import { useApp } from '../context/AppContext';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';

const BalanceTrendChart = () => {
  const { balanceHistory, theme } = useApp();

  const chartColors = theme === 'light' 
    ? ['#3E5743', '#A3B19B', '#D1C7B7', '#8D6E63', '#D4E1C9']
    : ['#D4E1C9', '#8D9A85', '#5C665D', '#BCAAA4', '#3E5743'];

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
            {payload[0].payload.date}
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
      transition={{ duration: 0.5, delay: 0.3 }}
      data-testid="balance-trend-chart"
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
        Balance Trend
      </h3>
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={balanceHistory}>
          <defs>
            <linearGradient id="balanceGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={chartColors[0]} stopOpacity={0.3} />
              <stop offset="95%" stopColor={chartColors[0]} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid 
            strokeDasharray="3 3" 
            stroke={theme === 'light' ? '#E2E5E0' : '#2C352E'}
            vertical={false}
          />
          <XAxis 
            dataKey="date" 
            stroke={theme === 'light' ? '#5C665D' : '#A3B19B'}
            style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '12px' }}
          />
          <YAxis 
            stroke={theme === 'light' ? '#5C665D' : '#A3B19B'}
            style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '12px' }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area 
            type="monotone" 
            dataKey="balance" 
            stroke={chartColors[0]} 
            fill="url(#balanceGradient)"
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </motion.div>
  );
};

export default BalanceTrendChart;