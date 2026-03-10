import { Building2, ArrowRight, MapPin, Activity } from 'lucide-react';
import { NetworkHospital } from '@/types/hospital';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface NetworkHospitalsCardProps {
  hospitals: NetworkHospital[];
  onTransfer?: (hospitalId: string) => void;
}

export function NetworkHospitalsCard({ hospitals, onTransfer }: NetworkHospitalsCardProps) {
  const getReadinessColor = (score: number) => {
    if (score >= 80) return 'text-success';
    if (score >= 60) return 'text-warning';
    return 'text-danger';
  };

  return (
    <div className="card-stat">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
          <Building2 className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground">Hospital Network</h3>
          <p className="text-xs text-muted-foreground">Cross-hospital coordination</p>
        </div>
      </div>

      <div className="space-y-3">
        {hospitals.map((hospital) => (
          <div 
            key={hospital.id}
            className={cn(
              "p-4 rounded-xl border transition-all",
              hospital.canAcceptTransfer 
                ? "border-success/30 bg-success-light/30 hover:border-success/50" 
                : "border-border bg-muted/30"
            )}
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <h4 className="font-semibold text-foreground text-sm">{hospital.name}</h4>
                <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                  <MapPin className="w-3 h-3" />
                  <span>{hospital.distance} km away</span>
                </div>
              </div>
              <div className={cn(
                "flex items-center gap-1 text-sm font-bold",
                getReadinessColor(hospital.readinessScore)
              )}>
                <Activity className="w-4 h-4" />
                {hospital.readinessScore}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 mb-3">
              <div className="text-center p-2 rounded-lg bg-card">
                <p className="text-xs text-muted-foreground">ICU</p>
                <p className="text-sm font-bold text-foreground">{hospital.icuAvailable}</p>
              </div>
              <div className="text-center p-2 rounded-lg bg-card">
                <p className="text-xs text-muted-foreground">General</p>
                <p className="text-sm font-bold text-foreground">{hospital.generalAvailable}</p>
              </div>
              <div className="text-center p-2 rounded-lg bg-card">
                <p className="text-xs text-muted-foreground">Emergency</p>
                <p className="text-sm font-bold text-foreground">{hospital.emergencyAvailable}</p>
              </div>
            </div>

            {hospital.canAcceptTransfer ? (
              <Button 
                size="sm" 
                className="w-full btn-accept gap-2"
                onClick={() => onTransfer?.(hospital.id)}
              >
                Route Patient Here
                <ArrowRight className="w-4 h-4" />
              </Button>
            ) : (
              <div className="text-center py-2 text-xs text-muted-foreground">
                Cannot accept transfers currently
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
