import { IndianRupee, TrendingUp, TrendingDown, Clock, Route } from 'lucide-react';
import { FinancialMetrics } from '@/types/hospital';
import { cn } from '@/lib/utils';

interface FinancialMetricsCardProps {
  metrics: FinancialMetrics;
}

export function FinancialMetricsCard({ metrics }: FinancialMetricsCardProps) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(value);
  };

  return (
    <div className="card-stat">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-success-light flex items-center justify-center">
          <IndianRupee className="w-5 h-5 text-success" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground">Financial & Resource Impact</h3>
          <p className="text-xs text-muted-foreground">AI-backed visibility</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* ICU Revenue */}
        <div className="p-3 rounded-xl bg-success-light/50">
          <div className="flex items-center gap-2 mb-1">
            <TrendingUp className="w-4 h-4 text-success" />
            <span className="text-xs text-muted-foreground">ICU Occupancy Revenue</span>
          </div>
          <p className="text-lg font-bold text-success">
            {formatCurrency(metrics.icuOccupancyRevenue)}
          </p>
          <p className="text-xs text-muted-foreground">Today's projection</p>
        </div>

        {/* Overflow Loss */}
        <div className="p-3 rounded-xl bg-danger-light/50">
          <div className="flex items-center gap-2 mb-1">
            <TrendingDown className="w-4 h-4 text-danger" />
            <span className="text-xs text-muted-foreground">Overflow Loss Avoided</span>
          </div>
          <p className="text-lg font-bold text-danger">
            {formatCurrency(metrics.emergencyOverflowLoss)}
          </p>
          <p className="text-xs text-muted-foreground">Saved via routing</p>
        </div>

        {/* Routing Efficiency */}
        <div className="p-3 rounded-xl bg-primary/10">
          <div className="flex items-center gap-2 mb-1">
            <Route className="w-4 h-4 text-primary" />
            <span className="text-xs text-muted-foreground">Routing Efficiency</span>
          </div>
          <p className="text-lg font-bold text-primary">
            {metrics.routingEfficiency}%
          </p>
          <p className="text-xs text-muted-foreground">Ambulance optimization</p>
        </div>

        {/* Overtime Prediction */}
        <div className="p-3 rounded-xl bg-warning-light/50">
          <div className="flex items-center gap-2 mb-1">
            <Clock className="w-4 h-4 text-warning" />
            <span className="text-xs text-muted-foreground">Staff Overtime</span>
          </div>
          <p className="text-lg font-bold text-warning">
            {metrics.staffOvertimePrediction}h
          </p>
          <p className="text-xs text-muted-foreground">Predicted today</p>
        </div>
      </div>

      {/* Daily Revenue Bar */}
      <div className="mt-4 p-4 rounded-xl bg-gradient-to-r from-primary/10 to-success-light">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Daily Revenue Projection</p>
            <p className="text-2xl font-bold text-foreground">
              {formatCurrency(metrics.dailyRevenueProjection)}
            </p>
          </div>
          <TrendingUp className="w-8 h-8 text-success" />
        </div>
      </div>
    </div>
  );
}
