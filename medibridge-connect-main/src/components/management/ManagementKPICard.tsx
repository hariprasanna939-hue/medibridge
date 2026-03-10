import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ManagementKPICardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  status?: 'good' | 'warning' | 'critical';
  large?: boolean;
}

export function ManagementKPICard({ 
  title, 
  value, 
  subtitle, 
  icon: Icon, 
  trend,
  status = 'good',
  large = false
}: ManagementKPICardProps) {
  const statusColors = {
    good: 'text-success bg-success-light',
    warning: 'text-warning bg-warning-light',
    critical: 'text-danger bg-danger-light'
  };

  const statusBorder = {
    good: 'border-l-success',
    warning: 'border-l-warning',
    critical: 'border-l-danger'
  };

  return (
    <div className={cn(
      "card-stat border-l-4",
      statusBorder[status],
      large && "col-span-2"
    )}>
      <div className="flex items-start justify-between mb-3">
        <div className={cn(
          "w-12 h-12 rounded-xl flex items-center justify-center",
          statusColors[status]
        )}>
          <Icon className="w-6 h-6" />
        </div>
        {trend && (
          <span className={cn(
            "text-sm font-medium px-2 py-1 rounded-full",
            trend.isPositive ? "bg-success-light text-success" : "bg-danger-light text-danger"
          )}>
            {trend.isPositive ? '↑' : '↓'} {Math.abs(trend.value)}%
          </span>
        )}
      </div>

      <p className="text-sm font-medium text-muted-foreground mb-1">{title}</p>
      <p className={cn(
        "font-bold text-foreground",
        large ? "text-4xl" : "text-2xl"
      )}>
        {value}
      </p>
      {subtitle && (
        <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
      )}
    </div>
  );
}
