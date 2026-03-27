// @ts-nocheck
import { useState } from 'react';
import { Transaction, TransactionType, Theme } from '../App';
import { TransactionList } from '../TransactionList';
import { FilterTabs } from '../FilterTabs';

interface TransactionsScreenProps {
  transactions: Transaction[];
  theme: Theme;
}

export function TransactionsScreen({ transactions, theme }: TransactionsScreenProps) {
  const [activeFilter, setActiveFilter] = useState<TransactionType | 'all'>('all');

  const filteredTransactions = activeFilter === 'all' 
    ? transactions 
    : transactions.filter(t => t.type === activeFilter);

  return (
    <div className="px-4 pb-20">
      <div className="py-4">
        <FilterTabs 
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          counts={{
            all: transactions.length,
            received: transactions.filter(t => t.type === 'received').length,
            sent: transactions.filter(t => t.type === 'sent').length,
            debt: transactions.filter(t => t.type === 'debt').length,
          }}
          theme={theme}
        />
      </div>
      <TransactionList transactions={filteredTransactions} theme={theme} />
    </div>
  );
}