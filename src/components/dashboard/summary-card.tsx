import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowDown, ArrowUp } from 'lucide-react';

interface SummaryCardProps {
  title: string;
  value: number;
  change: number;
  icon: React.ReactNode;
  isCurrency?: boolean;
}

export function SummaryCard({
  title,
  value,
  change,
  icon,
  isCurrency = true,
}: SummaryCardProps) {
  const isPositive = change >= 0;
  const formattedValue = isCurrency
    ? new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
      }).format(value)
    : value.toLocaleString();

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{formattedValue}</div>
        <p className="text-xs text-muted-foreground flex items-center gap-1">
          {isPositive ? (
            <span className="text-emerald-600 flex items-center font-medium">
              <ArrowUp className="h-3 w-3 mr-1" /> +{change}%
            </span>
          ) : (
            <span className="text-red-600 flex items-center font-medium">
              <ArrowDown className="h-3 w-3 mr-1" /> {change}%
            </span>
          )}
          from last month
        </p>
      </CardContent>
    </Card>
  );
}
