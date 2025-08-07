import { summaryData, transactions } from '@/lib/data';
import { DashboardClient } from '@/components/dashboard/dashboard-client';

export default function Home() {
  // In a real app, you would fetch this data from an API.
  // For this demonstration, we are importing it from a local file.
  return (
    <div className="min-h-screen w-full bg-background text-foreground">
      <DashboardClient summary={summaryData} transactions={transactions} />
    </div>
  );
}
