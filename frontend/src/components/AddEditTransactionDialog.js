import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

const CATEGORIES = [
  'Groceries',
  'Rent',
  'Utilities',
  'Transportation',
  'Entertainment',
  'Healthcare',
  'Shopping',
  'Dining',
  'Salary',
  'Freelance',
  'Investment',
  'Gift',
  'Other'
];

const AddEditTransactionDialog = ({ isOpen, onClose, transaction }) => {
  const { addTransaction, updateTransaction, theme } = useApp();
  const [formData, setFormData] = useState({
    type: 'expense',
    category: 'Groceries',
    amount: '',
    date: new Date().toISOString().split('T')[0],
    description: ''
  });

  useEffect(() => {
    if (transaction) {
      setFormData({
        type: transaction.type,
        category: transaction.category,
        amount: transaction.amount.toString(),
        date: transaction.date,
        description: transaction.description || ''
      });
    } else {
      setFormData({
        type: 'expense',
        category: 'Groceries',
        amount: '',
        date: new Date().toISOString().split('T')[0],
        description: ''
      });
    }
  }, [transaction, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const amount = parseFloat(formData.amount);
    
    if (isNaN(amount) || amount <= 0) {
      alert('Please enter a valid amount');
      return;
    }

    if (transaction) {
      updateTransaction(transaction.id, {
        ...formData,
        amount
      });
    } else {
      addTransaction({
        ...formData,
        amount
      });
    }
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent 
        data-testid="add-edit-transaction-dialog"
        className="sm:max-w-md"
        style={{
          backgroundColor: theme === 'light' ? '#FFFFFF' : '#1A1E1B',
          borderColor: theme === 'light' ? '#E2E5E0' : '#2C352E'
        }}
      >
        <DialogHeader>
          <DialogTitle style={{
            fontFamily: 'Manrope, sans-serif',
            color: theme === 'light' ? '#1A1D1A' : '#F7F8F6'
          }}>
            {transaction ? 'Edit Transaction' : 'Add Transaction'}
          </DialogTitle>
          <DialogDescription style={{
            fontFamily: 'IBM Plex Sans, sans-serif',
            color: theme === 'light' ? '#5C665D' : '#A3B19B'
          }}>
            {transaction ? 'Update the transaction details' : 'Add a new transaction to your records'}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          {/* Type */}
          <div>
            <Label style={{
              fontFamily: 'IBM Plex Sans, sans-serif',
              color: theme === 'light' ? '#1A1D1A' : '#F7F8F6'
            }}>
              Type
            </Label>
            <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
              <SelectTrigger 
                data-testid="transaction-type"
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
                <SelectItem value="income">Income</SelectItem>
                <SelectItem value="expense">Expense</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Category */}
          <div>
            <Label style={{
              fontFamily: 'IBM Plex Sans, sans-serif',
              color: theme === 'light' ? '#1A1D1A' : '#F7F8F6'
            }}>
              Category
            </Label>
            <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
              <SelectTrigger 
                data-testid="transaction-category"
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

          {/* Amount */}
          <div>
            <Label style={{
              fontFamily: 'IBM Plex Sans, sans-serif',
              color: theme === 'light' ? '#1A1D1A' : '#F7F8F6'
            }}>
              Amount ($)
            </Label>
            <Input
              data-testid="transaction-amount"
              type="number"
              step="0.01"
              min="0"
              value={formData.amount}
              onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
              className="mt-2"
              style={{
                backgroundColor: theme === 'light' ? '#F7F8F6' : '#2C352E',
                borderColor: theme === 'light' ? '#E2E5E0' : '#2C352E',
                color: theme === 'light' ? '#1A1D1A' : '#F7F8F6',
                fontFamily: 'IBM Plex Sans, sans-serif'
              }}
              required
            />
          </div>

          {/* Date */}
          <div>
            <Label style={{
              fontFamily: 'IBM Plex Sans, sans-serif',
              color: theme === 'light' ? '#1A1D1A' : '#F7F8F6'
            }}>
              Date
            </Label>
            <Input
              data-testid="transaction-date"
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="mt-2"
              style={{
                backgroundColor: theme === 'light' ? '#F7F8F6' : '#2C352E',
                borderColor: theme === 'light' ? '#E2E5E0' : '#2C352E',
                color: theme === 'light' ? '#1A1D1A' : '#F7F8F6',
                fontFamily: 'IBM Plex Sans, sans-serif'
              }}
              required
            />
          </div>

          {/* Description */}
          <div>
            <Label style={{
              fontFamily: 'IBM Plex Sans, sans-serif',
              color: theme === 'light' ? '#1A1D1A' : '#F7F8F6'
            }}>
              Description (Optional)
            </Label>
            <Input
              data-testid="transaction-description"
              type="text"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="mt-2"
              style={{
                backgroundColor: theme === 'light' ? '#F7F8F6' : '#2C352E',
                borderColor: theme === 'light' ? '#E2E5E0' : '#2C352E',
                color: theme === 'light' ? '#1A1D1A' : '#F7F8F6',
                fontFamily: 'IBM Plex Sans, sans-serif'
              }}
            />
          </div>

          <div className="flex gap-2 justify-end mt-6">
            <Button
              data-testid="cancel-transaction"
              type="button"
              variant="outline"
              onClick={onClose}
              className="rounded-full"
              style={{
                borderColor: theme === 'light' ? '#E2E5E0' : '#2C352E',
                color: theme === 'light' ? '#1A1D1A' : '#F7F8F6',
                fontFamily: 'IBM Plex Sans, sans-serif'
              }}
            >
              Cancel
            </Button>
            <Button
              data-testid="save-transaction"
              type="submit"
              className="rounded-full"
              style={{
                backgroundColor: theme === 'light' ? '#3E5743' : '#D4E1C9',
                color: theme === 'light' ? '#FFFFFF' : '#1A1D1A',
                fontFamily: 'IBM Plex Sans, sans-serif'
              }}
            >
              {transaction ? 'Update' : 'Add'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddEditTransactionDialog;