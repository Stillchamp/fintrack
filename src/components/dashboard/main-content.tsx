
"use client";

import React from 'react';
import { summaryData, transactions } from '@/lib/data';
import { SummaryCards } from './summary-cards';
import { RecentTransactions } from './recent-transactions';
import { TransactionsTable } from './transactions-table';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Header } from './header';

interface MainContentProps {
  activePage: string;
  setActivePage: (page: string) => void;
}

export function MainContent({ activePage, setActivePage }: MainContentProps) {
    
  const recentTransactions = transactions.slice(0, 4);
    
  // In a real app, sorting would be more complex
  const sortedTransactions = [...transactions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const renderContent = () => {
    switch (activePage) {
      case 'Dashboard':
        return (
          <>
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold tracking-tight">Wallet Ledger</h2>
            </div>
            <SummaryCards summary={summaryData} />
            <RecentTransactions transactions={recentTransactions} onGoToTransactions={() => setActivePage('Transactions')} />
          </>
        );
      case 'Transactions':
        return (
            <TransactionsTable 
                transactions={sortedTransactions} 
                requestSort={() => {}} 
                sortConfig={{ key: 'date', direction: 'descending' }}
            />
        );
      case 'Reports':
        return (
          <Card>
            <CardHeader>
              <CardTitle>Reports Page</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Reports and analytics will be displayed here.</p>
            </CardContent>
          </Card>
        );
      case 'Settings':
        return (
          <Card>
            <CardHeader>
              <CardTitle>Settings Page</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Application settings will be configured here.</p>
            </CardContent>
          </Card>
        );
      default:
        return <div>Select a page</div>;
    }
  };

  return (
    <div className="flex flex-1 flex-col">
      <Header />
      <main className="flex-1 space-y-6 p-4 md:p-8 pt-6">
        {renderContent()}
      </main>
    </div>
  );
}
