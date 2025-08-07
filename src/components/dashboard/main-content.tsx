
"use client";

import React from 'react';
import { summaryData, transactions } from '@/lib/data';
import { SummaryCards } from './summary-cards';
import { TransactionsTable } from './transactions-table';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Header } from './header';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Image from 'next/image';
import { RecentTransactions } from './recent-transactions';

interface MainContentProps {
  activePage: string;
  setActivePage: (page: string) => void;
}

export function MainContent({ activePage, setActivePage }: MainContentProps) {
  // In a real app, sorting would be more complex
  const sortedTransactions = [...transactions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  const recentTransactions = sortedTransactions.slice(0, 5);

  const handleGoToTransactions = () => {
    setActivePage('Transactions');
  };

  const renderContent = () => {
    switch (activePage) {
      case 'Dashboard':
        return (
          <>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-bold tracking-tight">Wallet Ledger</h2>
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
              </div>
              <div className="flex items-center -space-x-2">
                <Avatar className="h-8 w-8 border-2 border-background">
                  <Image src="https://placehold.co/32x32.png" alt="User Ava" width={32} height={32} data-ai-hint="person face" />
                  <AvatarFallback>A</AvatarFallback>
                </Avatar>
                <Avatar className="h-8 w-8 border-2 border-background">
                  <Image src="https://placehold.co/32x32.png" alt="User Liam" width={32} height={32} data-ai-hint="person face" />
                  <AvatarFallback>L</AvatarFallback>
                </Avatar>
                <Avatar className="h-8 w-8 border-2 border-background">
                  <Image src="https://placehold.co/32x32.png" alt="User Noah" width={32} height={32} data-ai-hint="person face" />
                  <AvatarFallback>N</AvatarFallback>
                </Avatar>
                <Avatar className="h-8 w-8 border-2 border-background">
                  <AvatarFallback>+12</AvatarFallback>
                </Avatar>
              </div>
            </div>
            <Tabs defaultValue="overview" className="space-y-4">
              <TabsList>
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="transactions" onClick={() => setActivePage('Transactions')}>Transactions</TabsTrigger>
              </TabsList>
              <TabsContent value="overview" className="space-y-4">
                <SummaryCards summary={summaryData} />
                <RecentTransactions 
                    transactions={recentTransactions} 
                    onGoToTransactions={handleGoToTransactions}
                />
              </TabsContent>
            </Tabs>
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
