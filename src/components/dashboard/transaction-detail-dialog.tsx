import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Transaction } from '@/lib/types';
import { Separator } from '../ui/separator';

interface TransactionDetailDialogProps {
  transaction: Transaction;
  isOpen: boolean;
  onClose: () => void;
}

export function TransactionDetailDialog({
  transaction,
  isOpen,
  onClose,
}: TransactionDetailDialogProps) {

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatCurrency = (amount: number, currency: string) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
    }).format(amount);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Transaction Details</DialogTitle>
          <DialogDescription>
            Detailed information about the transaction.
          </DialogDescription>
        </DialogHeader>
        <Separator />
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-[100px_1fr] items-center gap-4">
            <span className="text-sm font-medium text-muted-foreground">ID</span>
            <span className="font-mono text-sm">{transaction.id}</span>
          </div>
          <div className="grid grid-cols-[100px_1fr] items-center gap-4">
            <span className="text-sm font-medium text-muted-foreground">Date</span>
            <span>{formatDate(transaction.date)}</span>
          </div>
          <div className="grid grid-cols-[100px_1fr] items-center gap-4">
            <span className="text-sm font-medium text-muted-foreground">Remark</span>
            <span>{transaction.remark}</span>
          </div>
          <div className="grid grid-cols-[100px_1fr] items-center gap-4">
            <span className="text-sm font-medium text-muted-foreground">Amount</span>
            <span className={`font-semibold ${
              transaction.type === 'Credit' ? 'text-emerald-600' : 'text-red-600'
            }`}>
              {formatCurrency(transaction.amount, transaction.currency)}
            </span>
          </div>
          <div className="grid grid-cols-[100px_1fr] items-center gap-4">
            <span className="text-sm font-medium text-muted-foreground">Type</span>
            <Badge
              variant="outline"
              className={
                transaction.type === 'Credit'
                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 w-fit'
                  : 'border-red-500/40 bg-red-500/10 text-red-700 dark:text-red-400 w-fit'
              }
            >
              <span className={`mr-2 h-2 w-2 rounded-full ${
                transaction.type === 'Credit' ? 'bg-emerald-500' : 'bg-red-500'
              }`}></span>
              {transaction.type}
            </Badge>
          </div>
        </div>
        <Separator />
        <DialogFooter>
          <Button onClick={onClose}>Close</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}