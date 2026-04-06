import React from 'react';
import { useApp } from '../context/AppContext';
import SummaryCards from '../components/SummaryCards';
import BalanceTrendChart from '../components/BalanceTrendChart';
import SpendingBreakdownChart from '../components/SpendingBreakdownChart';
import IncomeExpenseChart from '../components/IncomeExpenseChart';
import CategoryBarChart from '../components/CategoryBarChart';
import { motion } from 'framer-motion';

const DashboardPage = () => {
  const { theme } = useApp();

  return (
    <div className="p-4 md:p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Page Header */}
        <div className="mb-6 md:mb-8">
          <h2 className="text-2xl md:text-3xl tracking-tight mb-2" style={{
            fontFamily: 'Manrope, sans-serif',
            fontWeight: 700,
            color: theme === 'light' ? '#1A1D1A' : '#F7F8F6'
          }}>
            Overview
          </h2>
          <p className="text-sm md:text-base" style={{
            fontFamily: 'IBM Plex Sans, sans-serif',
            color: theme === 'light' ? '#5C665D' : '#A3B19B'
          }}>
            Your financial summary at a glance
          </p>
        </div>

        {/* Summary Cards */}
        <SummaryCards />

        {/* Charts Grid - 2 columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 mt-4 md:mt-6">
          <BalanceTrendChart />
          <SpendingBreakdownChart />
        </div>

        {/* More Charts - 2 columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 mt-4 md:mt-6">
          <IncomeExpenseChart />
          <CategoryBarChart />
        </div>
      </motion.div>
    </div>
  );
};

export default DashboardPage;