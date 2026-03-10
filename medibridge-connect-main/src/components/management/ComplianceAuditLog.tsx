import { FileText, Filter, Download } from 'lucide-react';
import { AuditLogEntry } from '@/types/hospital';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

interface ComplianceAuditLogProps {
  entries: AuditLogEntry[];
}

export function ComplianceAuditLog({ entries }: ComplianceAuditLogProps) {
  const [filter, setFilter] = useState<string>('all');

  const typeColors: Record<AuditLogEntry['type'], string> = {
    bed_update: 'bg-primary/10 text-primary',
    emergency_accept: 'bg-success-light text-success',
    emergency_reject: 'bg-danger-light text-danger',
    doctor_status: 'bg-warning-light text-warning',
    policy_change: 'bg-accent text-accent-foreground',
    mode_change: 'bg-critical-light text-critical'
  };

  const typeLabels: Record<AuditLogEntry['type'], string> = {
    bed_update: 'Bed Update',
    emergency_accept: 'Accepted',
    emergency_reject: 'Rejected',
    doctor_status: 'Doctor Status',
    policy_change: 'Policy',
    mode_change: 'Mode Change'
  };

  const filteredEntries = filter === 'all' 
    ? entries 
    : entries.filter(e => e.type === filter);

  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    }).format(date);
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-IN', {
      day: '2-digit',
      month: 'short'
    }).format(date);
  };

  return (
    <div className="card-stat">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <FileText className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Compliance & Audit Log</h3>
            <p className="text-xs text-muted-foreground">Government & accreditation records</p>
          </div>
        </div>
        <Button variant="outline" size="sm" className="gap-2">
          <Download className="w-4 h-4" />
          Export
        </Button>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
        {['all', 'emergency_accept', 'emergency_reject', 'bed_update', 'doctor_status'].map((type) => (
          <Button
            key={type}
            variant={filter === type ? 'default' : 'outline'}
            size="sm"
            className="shrink-0 text-xs"
            onClick={() => setFilter(type)}
          >
            {type === 'all' ? 'All' : typeLabels[type as AuditLogEntry['type']]}
          </Button>
        ))}
      </div>

      {/* Log entries */}
      <div className="space-y-2 max-h-[400px] overflow-y-auto">
        {filteredEntries.map((entry) => (
          <div 
            key={entry.id}
            className="flex items-start gap-3 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
          >
            <div className="text-center shrink-0">
              <p className="text-xs font-medium text-muted-foreground">{formatDate(entry.timestamp)}</p>
              <p className="text-sm font-semibold text-foreground">{formatTime(entry.timestamp)}</p>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className={cn(
                  "text-xs px-2 py-0.5 rounded-full font-medium",
                  typeColors[entry.type]
                )}>
                  {typeLabels[entry.type]}
                </span>
                <span className="text-xs text-muted-foreground">{entry.department}</span>
              </div>
              <p className="text-sm font-medium text-foreground">{entry.action}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{entry.details}</p>
              <p className="text-xs text-primary mt-1">By: {entry.user}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
