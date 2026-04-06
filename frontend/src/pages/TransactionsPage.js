import React from 'react';
import { useApp } from '../context/AppContext';
import TransactionsList from '../components/TransactionsList';
import AdvancedFilters from '../components/AdvancedFilters';
import ImportData from '../components/ImportData';
import { exportToCSV, exportToJSON } from '../utils/mockData';
import { Button } from '../components/ui/button';
import { Download } from 'lucide-react';
import { motion } from 'framer-motion';

const TransactionsPage = () => {
  const { theme, transactions } = useApp();

  return (
    <div className="p-4 md:p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Page Header */}
        <div className="mb-6 md:mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h2 className="text-2xl md:text-3xl tracking-tight mb-2" style={{
                fontFamily: 'Manrope, sans-serif',
                fontWeight: 700,
                color: theme === 'light' ? '#1A1D1A' : '#F7F8F6'
              }}>
                Transactions
              </h2>
              <p className="text-sm md:text-base" style={{
                fontFamily: 'IBM Plex Sans, sans-serif',
                color: theme === 'light' ? '#5C665D' : '#A3B19B'
              }}>
                View, search, and manage all your transactions
              </p>
            </div>

            {/* Import/Export Buttons */}
            <div className="flex gap-2">
              <ImportData />
              <Button
                data-testid="export-all-csv"
                onClick={() => exportToCSV(transactions)}
                variant="outline"
                className="rounded-full"
                style={{
                  borderColor: theme === 'light' ? '#E2E5E0' : '#2C352E',
                  color: theme === 'light' ? '#1A1D1A' : '#F7F8F6',
                  fontFamily: 'IBM Plex Sans, sans-serif'
                }}
              >
                <Download className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">CSV</span>
              </Button>
              <Button
                data-testid="export-all-json"
                onClick={() => exportToJSON(transactions)}
                variant="outline"
                className="rounded-full"
                style={{
                  borderColor: theme === 'light' ? '#E2E5E0' : '#2C352E',
                  color: theme === 'light' ? '#1A1D1A' : '#F7F8F6',
                  fontFamily: 'IBM Plex Sans, sans-serif'
                }}
              >
                <Download className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">JSON</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Advanced Filters */}
        <AdvancedFilters />

        {/* Transactions List */}
        <TransactionsList />
      </motion.div>
    </div>
  );
};

export default TransactionsPage;