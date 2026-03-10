import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useMockData } from '@/hooks/useMockData';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { AmbulanceAlertCard } from '@/components/alerts/AmbulanceAlertCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { AlertCircle, UserPlus, Check } from 'lucide-react';
import { AmbulanceAlert } from '@/types/hospital';
import { useToast } from '@/hooks/use-toast';

export default function Alerts() {
  const { user } = useAuth();
  const { alerts, allAlerts, acceptAlert, rejectAlert } = useMockData();
  const { toast } = useToast();
  
  const [preRegisterAlert, setPreRegisterAlert] = useState<AmbulanceAlert | null>(null);
  const [patientForm, setPatientForm] = useState({
    name: '',
    age: '',
    gender: 'male',
    notes: '',
  });

  const isReadOnly = user?.role === 'control_room';

  const handleAcceptAndPreRegister = (alert: AmbulanceAlert) => {
    setPreRegisterAlert(alert);
    setPatientForm({
      name: alert.patientInfo.name || '',
      age: alert.patientInfo.age?.toString() || '',
      gender: alert.patientInfo.gender || 'male',
      notes: '',
    });
  };

  const handlePreRegister = () => {
    if (preRegisterAlert) {
      acceptAlert(preRegisterAlert.id);
      const emergencyId = `EM-${Date.now().toString(36).toUpperCase()}`;
      toast({
        title: "Patient Pre-Registered",
        description: `Emergency ID: ${emergencyId}`,
      });
      setPreRegisterAlert(null);
    }
  };

  const acceptedAlerts = allAlerts.filter(a => a.status === 'accepted');
  const rejectedAlerts = allAlerts.filter(a => a.status === 'rejected');

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Page header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">Ambulance Alerts</h1>
          <p className="text-muted-foreground">Manage incoming emergency requests from 108 service</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <div className="card-stat text-center">
            <p className="text-3xl font-bold text-warning">{alerts.length}</p>
            <p className="text-sm text-muted-foreground">Pending</p>
          </div>
          <div className="card-stat text-center">
            <p className="text-3xl font-bold text-success">{acceptedAlerts.length}</p>
            <p className="text-sm text-muted-foreground">Accepted Today</p>
          </div>
          <div className="card-stat text-center">
            <p className="text-3xl font-bold text-danger">{rejectedAlerts.length}</p>
            <p className="text-sm text-muted-foreground">Rejected Today</p>
          </div>
        </div>

        {/* Pending alerts */}
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-warning" />
            Pending Alerts
          </h2>

          {alerts.length === 0 ? (
            <div className="card-medical p-12 text-center">
              <AlertCircle className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">No Pending Alerts</h3>
              <p className="text-muted-foreground">New ambulance requests will appear here in real-time</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {alerts.map((alert) => (
                <div key={alert.id} className="space-y-3">
                  <AmbulanceAlertCard
                    alert={alert}
                    onAccept={() => handleAcceptAndPreRegister(alert)}
                    onReject={rejectAlert}
                    isReadOnly={isReadOnly}
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent history */}
        {(acceptedAlerts.length > 0 || rejectedAlerts.length > 0) && (
          <div>
            <h2 className="text-lg font-semibold text-foreground mb-4">Recent Activity</h2>
            <div className="card-medical divide-y divide-border">
              {[...acceptedAlerts, ...rejectedAlerts].slice(0, 5).map((alert) => (
                <div key={alert.id} className="p-4 flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">{alert.ambulanceId}</p>
                    <p className="text-sm text-muted-foreground">{alert.patientInfo.emergencyType}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    alert.status === 'accepted' ? 'bg-success-light text-success' : 'bg-danger-light text-danger'
                  }`}>
                    {alert.status === 'accepted' ? 'Accepted' : 'Rejected'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Pre-registration Dialog */}
      <Dialog open={!!preRegisterAlert} onOpenChange={() => setPreRegisterAlert(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <UserPlus className="w-5 h-5 text-primary" />
              Pre-Register Patient
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="p-3 bg-secondary rounded-lg">
              <p className="text-sm font-medium text-foreground">{preRegisterAlert?.patientInfo.emergencyType}</p>
              <p className="text-xs text-muted-foreground">{preRegisterAlert?.ambulanceId} • ETA: {preRegisterAlert?.eta} min</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <Label>Patient Name</Label>
                <Input
                  placeholder="Enter name if known"
                  value={patientForm.name}
                  onChange={(e) => setPatientForm(prev => ({ ...prev, name: e.target.value }))}
                  className="mt-1"
                />
              </div>
              <div>
                <Label>Age</Label>
                <Input
                  type="number"
                  placeholder="Age"
                  value={patientForm.age}
                  onChange={(e) => setPatientForm(prev => ({ ...prev, age: e.target.value }))}
                  className="mt-1"
                />
              </div>
              <div>
                <Label>Gender</Label>
                <Select 
                  value={patientForm.gender}
                  onValueChange={(v) => setPatientForm(prev => ({ ...prev, gender: v }))}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Button className="w-full btn-accept touch-target" onClick={handlePreRegister}>
              <Check className="w-5 h-5 mr-2" />
              Accept & Generate Emergency ID
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
