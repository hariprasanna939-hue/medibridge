import { Activity } from 'lucide-react';
import { cn } from '@/lib/utils';

interface EmergencyLoadCardProps {
  current: number;
  max: number;
}

export function EmergencyLoadCard({ current, max }: EmergencyLoadCardProps) {
  const percentage = (current / max) * 100;
  
  const getLoadLevel = () => {
    if (percentage >= 80) return { label: 'High Load', color: 'text-danger', bg: 'bg-danger' };
    if (percentage >= 50) return { label: 'Moderate', color: 'text-warning', bg: 'bg-warning' };
    return { label: 'Normal', color: 'text-success', bg: 'bg-success' };
  };

  const { label, color, bg } = getLoadLevel();

  return (
    <div className="card-stat">
      <div className="flex items-center justify-between mb-4">
        <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center bg-primary/10")}>
          <Activity className="w-6 h-6 text-primary" />
        </div>
        <span className={cn("text-sm font-medium px-3 py-1 rounded-full", 
          percentage >= 80 ? 'badge-severity-critical' : 
          percentage >= 50 ? 'badge-severity-medium' : 'badge-severity-low'
        )}>
          {label}
        </span>
      </div>

      <h3 className="font-semibold text-foreground mb-1">Emergency Load</h3>
      
      <div className="flex items-baseline gap-1 mb-3">
        <span className={cn("text-3xl font-bold", color)}>{current}</span>
        <span className="text-muted-foreground">/ {max} cases</span>
      </div>

      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <div 
          className={cn("h-full rounded-full transition-all duration-500", bg)}
          style={{ width: `${Math.min(percentage, 100)}%` }}
        />
      </div>
    </div>
  );
}
