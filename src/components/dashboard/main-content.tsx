
"use client";

import React from 'react';
import { summaryData, transactions } from '@/lib/data';
import { SummaryCards } from './summary-cards';
import { TransactionsTable } from './transactions-table';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Image from 'next/image';
import { RecentTransactions } from './recent-transactions';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Share2, ChevronDown } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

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
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-2xl font-bold tracking-tight">Wallet Ledger</h2>
                  <ChevronDown className="h-5 w-5 text-muted-foreground" />
                  <Badge variant="outline" className="flex items-center gap-2 border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    Active
                  </Badge>
                </div>
                <div className="flex items-center -space-x-2 mt-1">
                  <Avatar className="h-6 w-6 border-2 border-background">
                    <Image src="https://placehold.co/24x24.png" alt="User Ava" width={24} height={24} data-ai-hint="person face" />
                    <AvatarFallback>A</AvatarFallback>
                  </Avatar>
                  <Avatar className="h-6 w-6 border-2 border-background">
                    <Image src="https://placehold.co/24x24.png" alt="User Liam" width={24} height={24} data-ai-hint="person face" />
                    <AvatarFallback>L</AvatarFallback>
                  </Avatar>
                  <Avatar className="h-6 w-6 border-2 border-background">
                    <Image src="https://placehold.co/24x24.png" alt="User Noah" width={24} height={24} data-ai-hint="person face" />
                    <AvatarFallback>N</AvatarFallback>
                  </Avatar>
                  <span className="pl-3 text-xs text-muted-foreground">+12 others</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <Share2 className="mr-2 h-4 w-4" />
                  Share
                </Button>
                <Button variant="ghost" size="icon">
                  <MoreHorizontal className="h-5 w-5" />
                </Button>
              </div>
            </div>
            <Tabs defaultValue="overview" className="space-y-4 pt-4">
              <TabsList className="bg-transparent p-0 border-b rounded-none">
                <TabsTrigger 
                  value="overview" 
                  className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none"
                >
                  Overview
                </TabsTrigger>
                <TabsTrigger 
                  value="transactions" 
                  onClick={() => setActivePage('Transactions')}
                  className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none"
                >
                  Transactions
                </TabsTrigger>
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
    <main className="flex-1 space-y-6 p-4 md:p-8 pt-6">
      {renderContent()}
    </main>
  );
}
