import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { X, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CATEGORIES = [
  'All', 'Groceries', 'Rent', 'Utilities', 'Transportation', 
  'Entertainment', 'Healthcare', 'Shopping', 'Dining', 
  'Salary', 'Freelance', 'Investment', 'Gift', 'Other'
];

const AdvancedFilters = () => {
  const { theme, advancedFilters, setAdvancedFilters } = useApp();
  const [isOpen, setIsOpen] = useState(false);

  const handleApplyFilters = () => {
    // Filters are now in context, will be applied automatically
    setIsOpen(false);
  };

  const handleResetFilters = () => {
    setAdvancedFilters({
      startDate: '',
      endDate: '',
      category: 'All',
      minAmount: '',
      maxAmount: '',
      type: 'all'
    });
  };

  const updateFilter = (key, value) => {
    setAdvancedFilters(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="mb-4">
      <Button
        data-testid="open-advanced-filters"
        onClick={() => setIsOpen(!isOpen)}
        variant="outline"
        className="rounded-full"
        style={{
          borderColor: theme === 'light' ? '#E2E5E0' : '#2C352E',
          color: theme === 'light' ? '#1A1D1A' : '#F7F8F6',
          fontFamily: 'IBM Plex Sans, sans-serif'
        }}
      >
        <Filter className="w-4 h-4 mr-2" />
        Advanced Filters
      </Button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 rounded-xl border p-4 md:p-6"
            style={{
              backgroundColor: theme === 'light' ? '#FFFFFF' : '#1A1E1B',
              borderColor: theme === 'light' ? '#E2E5E0' : '#2C352E'
            }}
          >
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg" style={{
                fontFamily: 'Manrope, sans-serif',
                fontWeight: 600,
                color: theme === 'light' ? '#1A1D1A' : '#F7F8F6'
              }}>
                Advanced Filters
              </h4>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-lg hover:-translate-y-1 transition-all duration-200"
                style={{
                  backgroundColor: theme === 'light' ? '#F7F8F6' : '#2C352E'
                }}
              >
                <X className="w-4 h-4" style={{
                  color: theme === 'light' ? '#1A1D1A' : '#F7F8F6'
                }} />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Date Range */}
              <div>
                <Label style={{
                  fontFamily: 'IBM Plex Sans, sans-serif',
                  color: theme === 'light' ? '#1A1D1A' : '#F7F8F6'
                }}>
                  Start Date
                </Label>
                <Input
                  data-testid="filter-start-date"
                  type="date"
                  value={advancedFilters.startDate}
                  onChange={(e) => updateFilter('startDate', e.target.value)}
                  className="mt-2"
                  style={{
                    backgroundColor: theme === 'light' ? '#F7F8F6' : '#2C352E',
                    borderColor: theme === 'light' ? '#E2E5E0' : '#2C352E',
                    color: theme === 'light' ? '#1A1D1A' : '#F7F8F6',
                    fontFamily: 'IBM Plex Sans, sans-serif'
                  }}
                />
              </div>

              <div>
                <Label style={{
                  fontFamily: 'IBM Plex Sans, sans-serif',
                  color: theme === 'light' ? '#1A1D1A' : '#F7F8F6'
                }}>
                  End Date
                </Label>
                <Input
                  data-testid="filter-end-date"
                  type="date"
                  value={advancedFilters.endDate}
                  onChange={(e) => updateFilter('endDate', e.target.value)}
                  className="mt-2"
                  style={{
                    backgroundColor: theme === 'light' ? '#F7F8F6' : '#2C352E',
                    borderColor: theme === 'light' ? '#E2E5E0' : '#2C352E',
                    color: theme === 'light' ? '#1A1D1A' : '#F7F8F6',
                    fontFamily: 'IBM Plex Sans, sans-serif'
                  }}
                />
              </div>

              {/* Category */}
              <div>
                <Label style={{
                  fontFamily: 'IBM Plex Sans, sans-serif',
                  color: theme === 'light' ? '#1A1D1A' : '#F7F8F6'
                }}>
                  Category
                </Label>
                <Select value={advancedFilters.category} onValueChange={(value) => updateFilter('category', value)}>
                  <SelectTrigger 
                    data-testid="filter-category"
                    className="mt-2"
                    style={{
                      backgroundColor: theme === 'light' ? '#F7F8F6' : '#2C352E',
                      borderColor: theme === 'light' ? '#E2E5E0' : '#2C352E',
                      color: theme === 'light' ? '#1A1D1A' : '#F7F8F6',
                      fontFamily: 'IBM Plex Sans, sans-serif'
                    }}
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent style={{
                    backgroundColor: theme === 'light' ? '#FFFFFF' : '#1A1E1B',
                    borderColor: theme === 'light' ? '#E2E5E0' : '#2C352E'
                  }}>
                    {CATEGORIES.map(cat => (
                      <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Price Range */}
              <div>
                <Label style={{
                  fontFamily: 'IBM Plex Sans, sans-serif',
                  color: theme === 'light' ? '#1A1D1A' : '#F7F8F6'
                }}>
                  Min Amount ($)
                </Label>
                <Input
                  data-testid="filter-min-amount"
                  type="number"
                  placeholder="0"
                  value={advancedFilters.minAmount}
                  onChange={(e) => updateFilter('minAmount', e.target.value)}
                  className="mt-2"
                  style={{
                    backgroundColor: theme === 'light' ? '#F7F8F6' : '#2C352E',
                    borderColor: theme === 'light' ? '#E2E5E0' : '#2C352E',
                    color: theme === 'light' ? '#1A1D1A' : '#F7F8F6',
                    fontFamily: 'IBM Plex Sans, sans-serif'
                  }}
                />
              </div>

              <div>
                <Label style={{
                  fontFamily: 'IBM Plex Sans, sans-serif',
                  color: theme === 'light' ? '#1A1D1A' : '#F7F8F6'
                }}>
                  Max Amount ($)
                </Label>
                <Input
                  data-testid="filter-max-amount"
                  type="number"
                  placeholder="10000"
                  value={advancedFilters.maxAmount}
                  onChange={(e) => updateFilter('maxAmount', e.target.value)}
                  className="mt-2"
                  style={{
                    backgroundColor: theme === 'light' ? '#F7F8F6' : '#2C352E',
                    borderColor: theme === 'light' ? '#E2E5E0' : '#2C352E',
                    color: theme === 'light' ? '#1A1D1A' : '#F7F8F6',
                    fontFamily: 'IBM Plex Sans, sans-serif'
                  }}
                />
              </div>

              {/* Type */}
              <div>
                <Label style={{
                  fontFamily: 'IBM Plex Sans, sans-serif',
                  color: theme === 'light' ? '#1A1D1A' : '#F7F8F6'
                }}>
                  Type
                </Label>
                <Select value={advancedFilters.type} onValueChange={(value) => updateFilter('type', value)}>
                  <SelectTrigger 
                    data-testid="filter-type-advanced"
                    className="mt-2"
                    style={{
                      backgroundColor: theme === 'light' ? '#F7F8F6' : '#2C352E',
                      borderColor: theme === 'light' ? '#E2E5E0' : '#2C352E',
                      color: theme === 'light' ? '#1A1D1A' : '#F7F8F6',
                      fontFamily: 'IBM Plex Sans, sans-serif'
                    }}
                  >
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
              </div>
            </div>

            <div className="flex gap-2 mt-6">
              <Button
                data-testid="apply-filters"
                onClick={handleApplyFilters}
                className="rounded-full"
                style={{
                  backgroundColor: theme === 'light' ? '#3E5743' : '#D4E1C9',
                  color: theme === 'light' ? '#FFFFFF' : '#1A1D1A',
                  fontFamily: 'IBM Plex Sans, sans-serif'
                }}
              >
                Apply Filters
              </Button>
              <Button
                data-testid="reset-filters"
                onClick={handleResetFilters}
                variant="outline"
                className="rounded-full"
                style={{
                  borderColor: theme === 'light' ? '#E2E5E0' : '#2C352E',
                  color: theme === 'light' ? '#1A1D1A' : '#F7F8F6',
                  fontFamily: 'IBM Plex Sans, sans-serif'
                }}
              >
                Reset
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdvancedFilters;
