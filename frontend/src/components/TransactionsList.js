import React, { useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { Search, Filter, Download, Plus, Pencil, Trash2, ArrowUpDown } from 'lucide-react';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Button } from './ui/button';
import { motion } from 'framer-motion';
import { exportToCSV, exportToJSON } from '../utils/mockData';
import AddEditTransactionDialog from './AddEditTransactionDialog';

const TransactionsList = () => {
  const { 
    transactions, 
    role, 
    theme, 
    searchQuery, 
    setSearchQuery, 
    filterType, 
    setFilterType,
    sortBy,
    setSortBy,
    sortOrder,
    setSortOrder,
    advancedFilters,
    deleteTransaction
  } = useApp();

  const [isAddDialogOpen, setIsAddDialogOpen] = React.useState(false);
  const [editingTransaction, setEditingTransaction] = React.useState(null);

  // Filter and sort transactions
  const filteredTransactions = useMemo(() => {
    let filtered = transactions;

    // Apply search
    if (searchQuery) {
      filtered = filtered.filter(t => 
        t.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.description?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply basic type filter
    if (filterType !== 'all') {
      filtered = filtered.filter(t => t.type === filterType);
    }

    // Apply advanced filters
    if (advancedFilters.startDate) {
      filtered = filtered.filter(t => new Date(t.date) >= new Date(advancedFilters.startDate));
    }

    if (advancedFilters.endDate) {
      filtered = filtered.filter(t => new Date(t.date) <= new Date(advancedFilters.endDate));
    }

    if (advancedFilters.category && advancedFilters.category !== 'All') {
      filtered = filtered.filter(t => t.category === advancedFilters.category);
    }

    if (advancedFilters.minAmount) {
      filtered = filtered.filter(t => t.amount >= parseFloat(advancedFilters.minAmount));
    }

    if (advancedFilters.maxAmount) {
      filtered = filtered.filter(t => t.amount <= parseFloat(advancedFilters.maxAmount));
    }

    if (advancedFilters.type && advancedFilters.type !== 'all') {
      filtered = filtered.filter(t => t.type === advancedFilters.type);
    }

    // Apply sorting
    filtered = [...filtered].sort((a, b) => {
      let comparison = 0;
      if (sortBy === 'date') {
        comparison = new Date(a.date).getTime() - new Date(b.date).getTime();
      } else if (sortBy === 'amount') {
        comparison = a.amount - b.amount;
      } else if (sortBy === 'category') {
        comparison = a.category.localeCompare(b.category);
      }
      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return filtered;
  }, [transactions, searchQuery, filterType, sortBy, sortOrder, advancedFilters]);

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
  };

  const handleEdit = (transaction) => {
    setEditingTransaction(transaction);
    setIsAddDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsAddDialogOpen(false);
    setEditingTransaction(null);
  };

  return (
    <div>
      <div className="flex items-center justify-end mb-4">
        {role === 'admin' && (
          <Button
            data-testid="add-transaction-button"
            onClick={() => setIsAddDialogOpen(true)}
            className="rounded-full"
            style={{
              backgroundColor: theme === 'light' ? '#3E5743' : '#D4E1C9',
              color: theme === 'light' ? '#FFFFFF' : '#1A1D1A',
              fontFamily: 'IBM Plex Sans, sans-serif'
            }}
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Transaction
          </Button>
        )}
      </div>

      {/* Filters and Search */}
      <div className="rounded-xl border p-4 mb-4" style={{
        backgroundColor: theme === 'light' ? '#FFFFFF' : '#1A1E1B',
        borderColor: theme === 'light' ? '#E2E5E0' : '#2C352E'
      }}>
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4" style={{
              color: theme === 'light' ? '#5C665D' : '#A3B19B'
            }} />
            <Input
              data-testid="search-transactions"
              placeholder="Search transactions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 rounded-full"
              style={{
                backgroundColor: theme === 'light' ? '#F7F8F6' : '#2C352E',
                borderColor: theme === 'light' ? '#E2E5E0' : '#2C352E',
                color: theme === 'light' ? '#1A1D1A' : '#F7F8F6',
                fontFamily: 'IBM Plex Sans, sans-serif'
              }}
            />
          </div>

          {/* Filter by Type */}
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger 
              data-testid="filter-type"
              className="w-full md:w-40 rounded-full" 
              style={{
                backgroundColor: theme === 'light' ? '#F7F8F6' : '#2C352E',
                borderColor: theme === 'light' ? '#E2E5E0' : '#2C352E',
                color: theme === 'light' ? '#1A1D1A' : '#F7F8F6',
                fontFamily: 'IBM Plex Sans, sans-serif'
              }}
            >
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent style={{
              backgroundColor: theme === 'light' ? '#FFFFFF' : '#1A1E1B',
              borderColor: theme === 'light' ? '#E2E5E0' : '#2C352E'
            }}>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="income">Income</SelectItem>
              <SelectItem value="expense">Expense</SelectItem>
            </SelectContent>
          </Select>

          {/* Export */}
          <div className="flex gap-2">
            <Button
              data-testid="export-csv"
              onClick={() => exportToCSV(filteredTransactions)}
              variant="outline"
              className="rounded-full"
              style={{
                borderColor: theme === 'light' ? '#E2E5E0' : '#2C352E',
                color: theme === 'light' ? '#1A1D1A' : '#F7F8F6',
                fontFamily: 'IBM Plex Sans, sans-serif'
              }}
            >
              <Download className="w-4 h-4 mr-2" />
              CSV
            </Button>
            <Button
              data-testid="export-json"
              onClick={() => exportToJSON(filteredTransactions)}
              variant="outline"
              className="rounded-full"
              style={{
                borderColor: theme === 'light' ? '#E2E5E0' : '#2C352E',
                color: theme === 'light' ? '#1A1D1A' : '#F7F8F6',
                fontFamily: 'IBM Plex Sans, sans-serif'
              }}
            >
              <Download className="w-4 h-4 mr-2" />
              JSON
            </Button>
          </div>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="rounded-xl border overflow-hidden" style={{
        backgroundColor: theme === 'light' ? '#FFFFFF' : '#1A1E1B',
        borderColor: theme === 'light' ? '#E2E5E0' : '#2C352E'
      }}>
        {filteredTransactions.length === 0 ? (
          <div className="p-12 text-center" data-testid="no-transactions">
            <p style={{
              fontFamily: 'IBM Plex Sans, sans-serif',
              color: theme === 'light' ? '#5C665D' : '#A3B19B'
            }}>
              No transactions found
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead style={{
                backgroundColor: theme === 'light' ? '#F7F8F6' : '#2C352E'
              }}>
                <tr>
                  <th className="px-6 py-4 text-left">
                    <button
                      data-testid="sort-date"
                      onClick={() => handleSort('date')}
                      className="flex items-center gap-2 transition-all duration-200 hover:opacity-70"
                      style={{
                        fontFamily: 'IBM Plex Sans, sans-serif',
                        fontSize: '12px',
                        fontWeight: 600,
                        color: theme === 'light' ? '#5C665D' : '#A3B19B',
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em'
                      }}
                    >
                      Date
                      <ArrowUpDown className="w-3 h-3" />
                    </button>
                  </th>
                  <th className="px-6 py-4 text-left">
                    <button
                      data-testid="sort-category"
                      onClick={() => handleSort('category')}
                      className="flex items-center gap-2 transition-all duration-200 hover:opacity-70"
                      style={{
                        fontFamily: 'IBM Plex Sans, sans-serif',
                        fontSize: '12px',
                        fontWeight: 600,
                        color: theme === 'light' ? '#5C665D' : '#A3B19B',
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em'
                      }}
                    >
                      Category
                      <ArrowUpDown className="w-3 h-3" />
                    </button>
                  </th>
                  <th className="px-6 py-4 text-left">
                    <span style={{
                      fontFamily: 'IBM Plex Sans, sans-serif',
                      fontSize: '12px',
                      fontWeight: 600,
                      color: theme === 'light' ? '#5C665D' : '#A3B19B',
                      textTransform: 'uppercase',
                      letterSpacing: '0.1em'
                    }}>
                      Type
                    </span>
                  </th>
                  <th className="px-6 py-4 text-right">
                    <button
                      data-testid="sort-amount"
                      onClick={() => handleSort('amount')}
                      className="flex items-center gap-2 ml-auto transition-all duration-200 hover:opacity-70"
                      style={{
                        fontFamily: 'IBM Plex Sans, sans-serif',
                        fontSize: '12px',
                        fontWeight: 600,
                        color: theme === 'light' ? '#5C665D' : '#A3B19B',
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em'
                      }}
                    >
                      Amount
                      <ArrowUpDown className="w-3 h-3" />
                    </button>
                  </th>
                  {role === 'admin' && (
                    <th className="px-6 py-4 text-right">
                      <span style={{
                        fontFamily: 'IBM Plex Sans, sans-serif',
                        fontSize: '12px',
                        fontWeight: 600,
                        color: theme === 'light' ? '#5C665D' : '#A3B19B',
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em'
                      }}>
                        Actions
                      </span>
                    </th>
                  )}
                </tr>
              </thead>
              <tbody>
                {filteredTransactions.map((transaction, index) => (
                  <motion.tr
                    key={transaction.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.02 }}
                    data-testid={`transaction-row-${index}`}
                    className="border-t transition-colors duration-200"
                    style={{
                      borderColor: theme === 'light' ? '#E2E5E0' : '#2C352E'
                    }}
                  >
                    <td className="px-6 py-4" style={{
                      fontFamily: 'IBM Plex Sans, sans-serif',
                      color: theme === 'light' ? '#1A1D1A' : '#F7F8F6'
                    }}>
                      {new Date(transaction.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </td>
                    <td className="px-6 py-4" style={{
                      fontFamily: 'IBM Plex Sans, sans-serif',
                      color: theme === 'light' ? '#1A1D1A' : '#F7F8F6'
                    }}>
                      {transaction.category}
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 rounded-full text-xs" style={{
                        fontFamily: 'IBM Plex Sans, sans-serif',
                        backgroundColor: transaction.type === 'income'
                          ? (theme === 'light' ? '#D4E1C9' : '#3E5743')
                          : (theme === 'light' ? '#FFCDD2' : '#D32F2F'),
                        color: transaction.type === 'income'
                          ? (theme === 'light' ? '#2E7D32' : '#D4E1C9')
                          : (theme === 'light' ? '#C62828' : '#FFCDD2')
                      }}>
                        {transaction.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right" style={{
                      fontFamily: 'Manrope, sans-serif',
                      fontWeight: 600,
                      color: transaction.type === 'income'
                        ? (theme === 'light' ? '#2E7D32' : '#4CAF50')
                        : (theme === 'light' ? '#C62828' : '#EF5350')
                    }}>
                      {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toLocaleString()}
                    </td>
                    {role === 'admin' && (
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            data-testid={`edit-transaction-${index}`}
                            onClick={() => handleEdit(transaction)}
                            className="p-2 rounded-lg transition-all duration-200 hover:-translate-y-1"
                            style={{
                              backgroundColor: theme === 'light' ? '#F7F8F6' : '#2C352E'
                            }}
                          >
                            <Pencil className="w-4 h-4" style={{
                              color: theme === 'light' ? '#3E5743' : '#D4E1C9'
                            }} />
                          </button>
                          <button
                            data-testid={`delete-transaction-${index}`}
                            onClick={() => deleteTransaction(transaction.id)}
                            className="p-2 rounded-lg transition-all duration-200 hover:-translate-y-1"
                            style={{
                              backgroundColor: theme === 'light' ? '#FFEBEE' : '#D32F2F'
                            }}
                          >
                            <Trash2 className="w-4 h-4" style={{
                              color: theme === 'light' ? '#C62828' : '#FFCDD2'
                            }} />
                          </button>
                        </div>
                      </td>
                    )}
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add/Edit Dialog */}
      <AddEditTransactionDialog
        isOpen={isAddDialogOpen}
        onClose={handleCloseDialog}
        transaction={editingTransaction}
      />
    </div>
  );
};

export default TransactionsList;