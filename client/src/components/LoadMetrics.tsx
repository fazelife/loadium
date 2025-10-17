import { TrendingUp, DollarSign, Clock } from "lucide-react";

interface LoadMetricsProps {
  totalLoads: number;
  avgRate: number;
  lastUpdated: string;
}

export function LoadMetrics({ totalLoads, avgRate, lastUpdated }: LoadMetricsProps) {
  return (
    <div className="flex gap-6 items-center text-sm">
      <div className="flex items-center gap-2" data-testid="metric-total-loads">
        <TrendingUp className="h-4 w-4 text-chart-2" />
        <span className="text-muted-foreground">Total Loads:</span>
        <span className="font-mono font-semibold">{totalLoads.toLocaleString()}</span>
      </div>
      <div className="flex items-center gap-2" data-testid="metric-avg-rate">
        <DollarSign className="h-4 w-4 text-primary" />
        <span className="text-muted-foreground">Avg Rate/Mile:</span>
        <span className="font-mono font-semibold">${avgRate.toFixed(2)}</span>
      </div>
      <div className="flex items-center gap-2" data-testid="text-last-updated">
        <Clock className="h-4 w-4 text-muted-foreground" />
        <span className="text-muted-foreground">Updated:</span>
        <span className="font-medium">{lastUpdated}</span>
      </div>
    </div>
  );
}
