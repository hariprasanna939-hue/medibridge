import { Wind, Zap, Activity, Circle } from 'lucide-react';
import { Equipment } from '@/types/hospital';
import { cn } from '@/lib/utils';

interface EquipmentCardProps {
  equipment: Equipment;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  wind: Wind,
  zap: Zap,
  activity: Activity,
  circle: Circle,
};

export function EquipmentCard({ equipment }: EquipmentCardProps) {
  const Icon = iconMap[equipment.icon] || Circle;
  const percentage = (equipment.available / equipment.total) * 100;
  
  const getStatusColor = () => {
    if (percentage >= 50) return 'text-success';
    if (percentage >= 25) return 'text-warning';
    return 'text-danger';
  };

  return (
    <div className="flex items-center gap-4 p-4 bg-secondary/50 rounded-xl">
      <div className="w-10 h-10 rounded-lg bg-card flex items-center justify-center shadow-soft">
        <Icon className={cn("w-5 h-5", getStatusColor())} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-medium text-foreground text-sm">{equipment.name}</p>
        <p className="text-xs text-muted-foreground">
          <span className={cn("font-semibold", getStatusColor())}>{equipment.available}</span>
          {' '}/ {equipment.total} available
        </p>
      </div>
    </div>
  );
}
