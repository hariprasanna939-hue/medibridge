import { Bed, Heart, AlertCircle, Plus, Minus } from 'lucide-react';
import { BedStatus } from '@/types/hospital';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface BedStatusCardProps {
  bed: BedStatus;
  onUpdate?: (change: number) => void;
  canEdit?: boolean;
}

const iconMap = {
  general: Bed,
  icu: Heart,
  emergency: AlertCircle,
};

export function BedStatusCard({ bed, onUpdate, canEdit }: BedStatusCardProps) {
  const Icon = iconMap[bed.type];
  const percentage = (bed.available / bed.total) * 100;
  
  const getStatusColor = () => {
    if (percentage >= 50) return 'text-success bg-success-light';
    if (percentage >= 25) return 'text-warning bg-warning-light';
    return 'text-danger bg-danger-light';
  };

  const getProgressColor = () => {
    if (percentage >= 50) return 'bg-success';
    if (percentage >= 25) return 'bg-warning';
    return 'bg-danger';
  };

  return (
    <div className="card-stat">
      <div className="flex items-start justify-between mb-4">
        <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", getStatusColor())}>
          <Icon className="w-6 h-6" />
        </div>
        {canEdit && onUpdate && (
          <div className="flex items-center gap-1">
            <Button 
              variant="outline" 
              size="icon" 
              className="h-8 w-8"
              onClick={() => onUpdate(-1)}
              disabled={bed.available === 0}
            >
              <Minus className="w-4 h-4" />
            </Button>
            <Button 
              variant="outline" 
              size="icon" 
              className="h-8 w-8"
              onClick={() => onUpdate(1)}
              disabled={bed.available === bed.total}
            >
              <Plus className="w-4 h-4" />
            </Button>
          </div>
        )}
      </div>

      <h3 className="font-semibold text-foreground mb-1">{bed.label}</h3>
      
      <div className="flex items-baseline gap-1 mb-3">
        <span className="text-3xl font-bold text-foreground">{bed.available}</span>
        <span className="text-muted-foreground">/ {bed.total}</span>
      </div>

      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <div 
          className={cn("h-full rounded-full transition-all duration-500", getProgressColor())}
          style={{ width: `${percentage}%` }}
        />
      </div>
      
      <p className="text-xs text-muted-foreground mt-2">
        {percentage.toFixed(0)}% available
      </p>
    </div>
  );
}
