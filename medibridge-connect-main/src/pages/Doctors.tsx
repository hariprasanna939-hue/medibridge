import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useMockData } from '@/hooks/useMockData';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { DoctorCard } from '@/components/doctors/DoctorCard';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default function Doctors() {
  const { user } = useAuth();
  const { doctors, departments, updateDoctorStatus } = useMockData();
  const [selectedDept, setSelectedDept] = useState<string>('All');

  const canEdit = user?.role === 'admin';

  const filteredDoctors = selectedDept === 'All' 
    ? doctors 
    : doctors.filter(d => d.department === selectedDept);

  const statusCounts = {
    on_duty: doctors.filter(d => d.status === 'on_duty').length,
    busy: doctors.filter(d => d.status === 'busy').length,
    on_call: doctors.filter(d => d.status === 'on_call').length,
    off_duty: doctors.filter(d => d.status === 'off_duty').length,
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Page header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">Doctor Management</h1>
          <p className="text-muted-foreground">Update availability status for emergency readiness</p>
        </div>

        {/* Status summary */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="card-stat text-center">
            <div className="w-3 h-3 rounded-full status-available mx-auto mb-2" />
            <p className="text-2xl font-bold text-foreground">{statusCounts.on_duty}</p>
            <p className="text-sm text-muted-foreground">On Duty</p>
          </div>
          <div className="card-stat text-center">
            <div className="w-3 h-3 rounded-full status-busy mx-auto mb-2" />
            <p className="text-2xl font-bold text-foreground">{statusCounts.busy}</p>
            <p className="text-sm text-muted-foreground">Busy</p>
          </div>
          <div className="card-stat text-center">
            <div className="w-3 h-3 rounded-full status-oncall mx-auto mb-2" />
            <p className="text-2xl font-bold text-foreground">{statusCounts.on_call}</p>
            <p className="text-sm text-muted-foreground">On Call</p>
          </div>
          <div className="card-stat text-center">
            <div className="w-3 h-3 rounded-full bg-muted mx-auto mb-2" />
            <p className="text-2xl font-bold text-foreground">{statusCounts.off_duty}</p>
            <p className="text-sm text-muted-foreground">Off Duty</p>
          </div>
        </div>

        {/* Department filter */}
        <div className="flex flex-wrap gap-2">
          <Button
            variant={selectedDept === 'All' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedDept('All')}
            className="touch-target"
          >
            All Departments
          </Button>
          {departments.map((dept) => (
            <Button
              key={dept}
              variant={selectedDept === dept ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedDept(dept)}
              className="touch-target"
            >
              {dept}
            </Button>
          ))}
        </div>

        {/* Doctor list */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredDoctors.map((doctor) => (
            <DoctorCard
              key={doctor.id}
              doctor={doctor}
              onStatusChange={updateDoctorStatus}
              canEdit={canEdit}
            />
          ))}
        </div>

        {!canEdit && (
          <div className="p-4 bg-secondary rounded-xl text-center">
            <p className="text-sm text-muted-foreground">
              Only Hospital Admins can modify doctor status. Contact admin for changes.
            </p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
