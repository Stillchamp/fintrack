import type { DashboardSummary } from '@/lib/types';
import { SummaryCard } from './summary-card';
import { Wallet, Landmark, ArrowLeftRight, Activity } from 'lucide-react';

export function SummaryCards({ summary }: { summary: DashboardSummary }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <SummaryCard
        title="Total Balance"
        value={summary.totalBalance}
        change={summary.balanceChange}
        icon={<Wallet className="h-5 w-5 text-muted-foreground" />}
      />
      <SummaryCard
        title="Total Credits"
        value={summary.totalCredits}
        change={summary.creditsChange}
        icon={<Landmark className="h-5 w-5 text-muted-foreground" />}
      />
      <SummaryCard
        title="Total Debits"
        value={summary.totalDebits}
        change={summary.debitsChange}
        icon={<ArrowLeftRight className="h-5 w-5 text-muted-foreground" />}
      />
      <SummaryCard
        title="Transactions"
        value={summary.transactionCount}
        change={summary.transactionChange}
        icon={<Activity className="h-5 w-5 text-muted-foreground" />}
        isCurrency={false}
      />
    </div>
  );
}
