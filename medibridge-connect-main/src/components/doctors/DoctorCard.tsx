import { Doctor, DoctorStatus } from '@/types/hospital';
import { User } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';

interface DoctorCardProps {
  doctor: Doctor;
  onStatusChange: (id: string, status: DoctorStatus) => void;
  canEdit?: boolean;
}

const statusConfig: Record<DoctorStatus, { label: string; class: string }> = {
  on_duty: { label: 'On Duty', class: '!bg-emerald-500 !text-white' },
  busy: { label: 'Busy', class: '!bg-amber-500 !text-white' },
  on_call: { label: 'On Call', class: '!bg-blue-500 !text-white' },
  off_duty: { label: 'Off Duty', class: '!bg-gray-300 !text-gray-700' },
};

export function DoctorCard({ doctor, onStatusChange, canEdit }: DoctorCardProps) {
  const status = statusConfig[doctor.status];

  return (
    <div
      className="card-stat flex items-center gap-4 transition-colors hover:bg-gray-200"
      style={{ backgroundColor: '#e5e7eb' }} // Explicit gray-200 for visibility
    >
      <div className="w-12 h-12 rounded-full bg-white/50 flex items-center justify-center flex-shrink-0">
        <User className="w-6 h-6 text-primary" />
      </div>

      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-foreground truncate">{doctor.name}</h4>
        <p className="text-sm text-muted-foreground">{doctor.department}</p>
        <p className="text-xs text-muted-foreground">{doctor.specialty}</p>
      </div>

      {canEdit ? (
        <Select
          value={doctor.status}
          onValueChange={(value: DoctorStatus) => onStatusChange(doctor.id, value)}
        >
          <SelectTrigger className={cn("w-[120px] h-8 text-xs font-medium border-0 focus:ring-0", status.class)}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="on_duty">On Duty</SelectItem>
            <SelectItem value="busy">Busy</SelectItem>
            <SelectItem value="on_call">On Call</SelectItem>
            <SelectItem value="off_duty">Off Duty</SelectItem>
          </SelectContent>
        </Select>
      ) : (
        <span className={cn("px-3 py-1.5 rounded-full text-xs font-medium", status.class)}>
          {status.label}
        </span>
      )}
    </div>
  );
}
