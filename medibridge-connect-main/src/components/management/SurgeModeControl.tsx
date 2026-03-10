import { AlertTriangle, Shield, Zap } from 'lucide-react';
import { SurgeMode } from '@/types/hospital';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface SurgeModeControlProps {
  currentMode: SurgeMode;
  onModeChange: (mode: SurgeMode) => void;
}

const modes: { mode: SurgeMode; label: string; icon: typeof Shield; description: string; color: string }[] = [
  {
    mode: 'normal',
    label: 'Normal',
    icon: Shield,
    description: 'Standard operations',
    color: 'bg-success text-success-foreground'
  },
  {
    mode: 'high_load',
    label: 'High Load',
    icon: Zap,
    description: 'Limited acceptance',
    color: 'bg-warning text-warning-foreground'
  },
  {
    mode: 'disaster',
    label: 'Disaster',
    icon: AlertTriangle,
    description: 'Life-threat only',
    color: 'bg-danger text-danger-foreground'
  }
];

export function SurgeModeControl({ currentMode, onModeChange }: SurgeModeControlProps) {
  return (
    <div className="card-stat">
      <h3 className="font-semibold text-foreground mb-4">Surge & Disaster Mode</h3>
      <p className="text-sm text-muted-foreground mb-4">
        Switch modes to control emergency routing and acceptance policies
      </p>
      
      <div className="grid grid-cols-3 gap-3">
        {modes.map(({ mode, label, icon: Icon, description, color }) => (
          <Button
            key={mode}
            variant="outline"
            className={cn(
              "h-auto flex-col gap-2 p-4 border-2 transition-all",
              currentMode === mode 
                ? cn(color, "border-transparent shadow-lg") 
                : "hover:border-primary/50"
            )}
            onClick={() => onModeChange(mode)}
          >
            <Icon className={cn(
              "w-6 h-6",
              currentMode === mode ? "" : "text-muted-foreground"
            )} />
            <span className="font-semibold text-sm">{label}</span>
            <span className={cn(
              "text-xs",
              currentMode === mode ? "opacity-90" : "text-muted-foreground"
            )}>
              {description}
            </span>
          </Button>
        ))}
      </div>

      {currentMode !== 'normal' && (
        <div className={cn(
          "mt-4 p-3 rounded-lg text-sm",
          currentMode === 'high_load' ? "bg-warning-light text-warning" : "bg-danger-light text-danger"
        )}>
          {currentMode === 'high_load' 
            ? "⚠️ High Load: Only critical and high-priority cases will be auto-accepted"
            : "🚨 Disaster Mode: Only life-threatening emergencies. All resources locked."}
        </div>
      )}
    </div>
  );
}
