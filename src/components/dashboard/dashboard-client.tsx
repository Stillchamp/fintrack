"use client";

import type { Transaction, DashboardSummary } from '@/lib/types';
import React, { useMemo, useState } from 'react';
import { Header } from './header';
import { SummaryCards } from './summary-cards';
import { TransactionsTable } from './transactions-table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

type SortConfig = {
  key: keyof Transaction | null;
  direction: 'ascending' | 'descending';
};

export function DashboardClient({
  summary,
  transactions,
}: {
  summary: DashboardSummary;
  transactions: Transaction[];
}) {
  const [sortConfig, setSortConfig] = useState<SortConfig>({
    key: 'date',
    direction: 'descending',
  });

  const sortedTransactions = useMemo(() => {
    let sortableItems = [...transactions];
    if (sortConfig.key) {
      sortableItems.sort((a, b) => {
        if (a[sortConfig.key!] < b[sortConfig.key!]) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (a[sortConfig.key!] > b[sortConfig.key!]) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableItems;
  }, [transactions, sortConfig]);

  const requestSort = (key: keyof Transaction) => {
    let direction: 'ascending' | 'descending' = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  return (
    <div className="flex flex-col">
      <Header />
      <main className="flex-1 space-y-6 p-4 md:p-8 pt-6">
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:w-auto md:inline-flex">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="transactions">Transactions</TabsTrigger>
          </TabsList>
          <TabsContent value="overview">
            <SummaryCards summary={summary} />
          </TabsContent>
          <TabsContent value="transactions">
            <TransactionsTable
              transactions={sortedTransactions}
              requestSort={requestSort}
              sortConfig={sortConfig}
            />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
