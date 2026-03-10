import { useState } from 'react';
import { Clock, MapPin, User, AlertTriangle, Check, X } from 'lucide-react';
import { AmbulanceAlert, Severity } from '@/types/hospital';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';

interface AmbulanceAlertCardProps {
  alert: AmbulanceAlert;
  onAccept: (id: string) => void;
  onReject: (id: string, reason: string) => void;
  isReadOnly?: boolean;
}

const severityConfig: Record<Severity, { label: string; class: string }> = {
  low: { label: 'Low', class: 'badge-severity-low' },
  medium: { label: 'Medium', class: 'badge-severity-medium' },
  high: { label: 'High', class: 'badge-severity-high' },
  critical: { label: 'Critical', class: 'badge-severity-critical' },
};

export function AmbulanceAlertCard({ alert, onAccept, onReject, isReadOnly }: AmbulanceAlertCardProps) {
  const [showRejectDialog, setShowRejectDialog] = useState(false);
  const [rejectReason, setRejectReason] = useState('');

  const severity = severityConfig[alert.severity];
  const isCritical = alert.severity === 'critical' || alert.eta <= 5;

  const handleReject = () => {
    if (rejectReason.trim()) {
      onReject(alert.id, rejectReason);
      setShowRejectDialog(false);
      setRejectReason('');
    }
  };

  return (
    <>
      <div className={cn(
        "card-medical p-5 animate-slide-in",
        isCritical && "ring-2 ring-danger/50"
      )}>
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={cn(
              "w-12 h-12 rounded-xl flex items-center justify-center",
              isCritical ? "bg-danger/10" : "bg-warning/10"
            )}>
              <AlertTriangle className={cn(
                "w-6 h-6",
                isCritical ? "text-danger animate-pulse-gentle" : "text-warning"
              )} />
            </div>
            <div>
              <p className="font-semibold text-foreground">{alert.ambulanceId}</p>
              <p className="text-sm text-muted-foreground">{alert.patientInfo.emergencyType}</p>
            </div>
          </div>
          <span className={cn("px-3 py-1 rounded-full text-xs font-medium", severity.class)}>
            {severity.label}
          </span>
        </div>

        {/* Patient condition */}
        <p className="text-foreground mb-4 leading-relaxed">{alert.patientCondition}</p>

        {/* Info grid */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="flex items-center gap-2 text-sm">
            <Clock className="w-4 h-4 text-muted-foreground" />
            <span className={cn(
              "font-semibold",
              alert.eta <= 5 ? "text-danger" : "text-foreground"
            )}>
              ETA: {alert.eta} min
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <User className="w-4 h-4 text-muted-foreground" />
            <span className="text-foreground">
              {alert.patientInfo.age}y, {alert.patientInfo.gender}
            </span>
          </div>
        </div>

        {/* Required facilities */}
        <div className="mb-5">
          <p className="text-xs font-medium text-muted-foreground mb-2">Required Facilities</p>
          <div className="flex flex-wrap gap-2">
            {alert.requiredFacilities.map((facility, i) => (
              <span key={i} className="px-2 py-1 bg-secondary text-secondary-foreground text-xs rounded-md">
                {facility}
              </span>
            ))}
          </div>
        </div>

        {/* Actions */}
        {!isReadOnly && (
          <div className="flex gap-3">
            <Button 
              className="flex-1 btn-accept touch-target"
              onClick={() => onAccept(alert.id)}
            >
              <Check className="w-5 h-5 mr-2" />
              Accept
            </Button>
            <Button 
              className="flex-1 btn-reject touch-target"
              onClick={() => setShowRejectDialog(true)}
            >
              <X className="w-5 h-5 mr-2" />
              Reject
            </Button>
          </div>
        )}
      </div>

      {/* Reject Dialog */}
      <Dialog open={showRejectDialog} onOpenChange={setShowRejectDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reject Emergency Request</DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <p className="text-sm text-muted-foreground mb-3">
              Please provide a reason for rejecting this emergency request. This will be logged for audit purposes.
            </p>
            <Textarea
              placeholder="Enter rejection reason..."
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              className="min-h-[100px]"
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowRejectDialog(false)}>
              Cancel
            </Button>
            <Button 
              className="btn-reject" 
              onClick={handleReject}
              disabled={!rejectReason.trim()}
            >
              Confirm Reject
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
