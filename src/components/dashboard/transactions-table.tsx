"use client";

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import type { Transaction } from '@/lib/types';
import { ArrowUpDown } from 'lucide-react';
import React from 'react';
import { TransactionDetailDialog } from './transaction-detail-dialog';

type SortConfig = {
  key: keyof Transaction | null;
  direction: 'ascending' | 'descending';
};

interface TransactionsTableProps {
  transactions: Transaction[];
  requestSort: (key: keyof Transaction) => void;
  sortConfig: SortConfig;
}

export function TransactionsTable({
  transactions,
  requestSort,
  sortConfig,
}: TransactionsTableProps) {
  const [selectedTransaction, setSelectedTransaction] = React.useState<Transaction | null>(null);

  const getSortIndicator = (key: keyof Transaction) => {
    if (sortConfig.key !== key) {
      return <ArrowUpDown className="ml-2 h-4 w-4 inline text-muted-foreground/50" />;
    }
    return sortConfig.direction === 'ascending' ? (
      <ArrowUpDown className="ml-2 h-4 w-4 inline" /> // A different icon could be used for up/down
    ) : (
      <ArrowUpDown className="ml-2 h-4 w-4 inline" />
    );
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatCurrency = (amount: number, type: 'Credit' | 'Debit') => {
    const value = type === 'Credit' ? amount : -amount;
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(value);
  };

  return (
    <>
    <Card>
      <CardHeader>
        <CardTitle>Transactions</CardTitle>
        <CardDescription>
          A list of your recent transactions from the ledger.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>
                  <Button variant="ghost" onClick={() => requestSort('date')} className="-ml-4">
                    Date
                    {getSortIndicator('date')}
                  </Button>
                </TableHead>
                <TableHead>Remark</TableHead>
                <TableHead>Type</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.length > 0 ? (
                transactions.map((tx) => (
                  <TableRow key={tx.id} onClick={() => setSelectedTransaction(tx)} className="cursor-pointer">
                    <TableCell className="font-medium">
                      {formatDate(tx.date)}
                    </TableCell>
                    <TableCell>{tx.remark}</TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={
                          tx.type === 'Credit'
                            ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
                            : 'border-red-500/40 bg-red-500/10 text-red-700 dark:text-red-400'
                        }
                      >
                         <span className={`mr-2 h-2 w-2 rounded-full ${
                          tx.type === 'Credit' ? 'bg-emerald-500' : 'bg-red-500'
                        }`}></span>
                        {tx.type}
                      </Badge>
                    </TableCell>
                    <TableCell
                      className={`text-right font-semibold ${
                        tx.type === 'Credit' ? 'text-emerald-600' : ''
                      }`}
                    >
                      {formatCurrency(tx.amount, tx.type)}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={4} className="h-24 text-center">
                    No transactions found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
    {selectedTransaction && (
        <TransactionDetailDialog
          transaction={selectedTransaction}
          isOpen={!!selectedTransaction}
          onClose={() => setSelectedTransaction(null)}
        />
      )}
    </>
  );
}