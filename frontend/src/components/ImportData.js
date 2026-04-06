import React, { useRef } from 'react';
import { useApp } from '../context/AppContext';
import { Button } from './ui/button';
import { Upload } from 'lucide-react';
import { toast } from 'sonner';

const ImportData = () => {
  const { setTransactions, theme } = useApp();
  const fileInputRef = useRef(null);

  const parseCSV = (text) => {
    const lines = text.split('\n').filter(line => line.trim());
    if (lines.length < 2) throw new Error('Invalid CSV format');
    
    const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
    const transactions = [];

    for (let i = 1; i < lines.length; i++) {
      const values = lines[i].split(',');
      if (values.length !== headers.length) continue;

      const transaction = {
        id: `imported-${Date.now()}-${i}`,
        date: values[headers.indexOf('date')]?.trim() || new Date().toISOString().split('T')[0],
        type: values[headers.indexOf('type')]?.trim().toLowerCase() || 'expense',
        category: values[headers.indexOf('category')]?.trim() || 'Other',
        amount: parseFloat(values[headers.indexOf('amount')]?.trim()) || 0,
        description: values[headers.indexOf('description')]?.trim() || '',
        timestamp: new Date(values[headers.indexOf('date')]?.trim() || Date.now()).getTime()
      };

      if (transaction.amount > 0) {
        transactions.push(transaction);
      }
    }

    return transactions;
  };

  const handleFileUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const text = await file.text();
      let importedTransactions = [];

      if (file.name.endsWith('.json')) {
        const data = JSON.parse(text);
        importedTransactions = Array.isArray(data) ? data : [data];
        // Ensure proper format
        importedTransactions = importedTransactions.map((t, i) => ({
          ...t,
          id: t.id || `imported-${Date.now()}-${i}`,
          timestamp: t.timestamp || new Date(t.date).getTime()
        }));
      } else if (file.name.endsWith('.csv')) {
        importedTransactions = parseCSV(text);
      } else {
        throw new Error('Unsupported file format. Please use CSV or JSON.');
      }

      if (importedTransactions.length === 0) {
        throw new Error('No valid transactions found in file.');
      }

      setTransactions(prev => [...importedTransactions, ...prev]);
      toast.success(`Successfully imported ${importedTransactions.length} transactions!`);
      
      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } catch (error) {
      toast.error(`Import failed: ${error.message}`);
      console.error('Import error:', error);
    }
  };

  return (
    <div>
      <input
        ref={fileInputRef}
        type="file"
        accept=".csv,.json"
        onChange={handleFileUpload}
        className="hidden"
        data-testid="file-input"
      />
      <Button
        data-testid="import-data"
        onClick={() => fileInputRef.current?.click()}
        variant="outline"
        className="rounded-full"
        style={{
          borderColor: theme === 'light' ? '#E2E5E0' : '#2C352E',
          color: theme === 'light' ? '#1A1D1A' : '#F7F8F6',
          fontFamily: 'IBM Plex Sans, sans-serif'
        }}
      >
        <Upload className="w-4 h-4 mr-2" />
        Import
      </Button>
    </div>
  );
};

export default ImportData;