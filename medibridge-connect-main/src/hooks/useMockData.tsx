import { useState, useEffect, useCallback } from 'react';
import { 
  HospitalReadiness, 
  AmbulanceAlert, 
  Doctor, 
  EmergencyStats,
  Severity,
  DoctorStatus 
} from '@/types/hospital';

const departments = ['Emergency', 'Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics', 'General Medicine'];

const initialDoctors: Doctor[] = [
  { id: '1', name: 'Dr. Arun Kumar', department: 'Emergency', status: 'on_duty', specialty: 'Emergency Medicine' },
  { id: '2', name: 'Dr. Priya Singh', department: 'Cardiology', status: 'on_duty', specialty: 'Cardiologist' },
  { id: '3', name: 'Dr. Rajesh Verma', department: 'Neurology', status: 'busy', specialty: 'Neurologist' },
  { id: '4', name: 'Dr. Meera Patel', department: 'Orthopedics', status: 'on_call', specialty: 'Orthopedic Surgeon' },
  { id: '5', name: 'Dr. Suresh Nair', department: 'Pediatrics', status: 'on_duty', specialty: 'Pediatrician' },
  { id: '6', name: 'Dr. Kavitha Rao', department: 'General Medicine', status: 'off_duty', specialty: 'General Physician' },
  { id: '7', name: 'Dr. Amit Shah', department: 'Emergency', status: 'on_duty', specialty: 'Trauma Specialist' },
  { id: '8', name: 'Dr. Neha Gupta', department: 'Cardiology', status: 'on_call', specialty: 'Interventional Cardiologist' },
];

const emergencyTypes = [
  'Cardiac Arrest', 'Road Traffic Accident', 'Stroke', 'Severe Burns', 
  'Respiratory Distress', 'Trauma', 'Poisoning', 'Fall Injury'
];

const conditions = [
  'Chest pain with shortness of breath',
  'Multiple fractures from vehicle collision',
  'Sudden loss of consciousness',
  'Severe breathing difficulty',
  'Burns covering 30% body surface',
  'Head injury with loss of consciousness',
  'Suspected spinal injury',
  'Severe allergic reaction'
];

const facilities = [
  ['ICU bed', 'Ventilator', 'Cardiologist'],
  ['Emergency bed', 'X-ray', 'Orthopedic surgeon'],
  ['ICU bed', 'CT scan', 'Neurologist'],
  ['Burns unit', 'Ventilator', 'Plastic surgeon'],
  ['Ventilator', 'ICU bed', 'Pulmonologist'],
];

function generateAlert(): AmbulanceAlert {
  const severity: Severity[] = ['low', 'medium', 'high', 'critical'];
  const randomSeverity = severity[Math.floor(Math.random() * severity.length)];
  
  return {
    id: crypto.randomUUID(),
    patientCondition: conditions[Math.floor(Math.random() * conditions.length)],
    severity: randomSeverity,
    eta: Math.floor(Math.random() * 20) + 3,
    requiredFacilities: facilities[Math.floor(Math.random() * facilities.length)],
    patientInfo: {
      name: Math.random() > 0.3 ? undefined : 'Unknown',
      age: Math.floor(Math.random() * 60) + 18,
      gender: ['male', 'female', 'other'][Math.floor(Math.random() * 3)] as 'male' | 'female' | 'other',
      emergencyType: emergencyTypes[Math.floor(Math.random() * emergencyTypes.length)],
    },
    ambulanceId: `KA-108-${Math.floor(Math.random() * 9000) + 1000}`,
    timestamp: new Date(),
    status: 'pending',
  };
}

export function useMockData() {
  const [readiness, setReadiness] = useState<HospitalReadiness>({
    score: 78,
    beds: [
      { type: 'general', available: 45, total: 120, label: 'General Beds' },
      { type: 'icu', available: 8, total: 20, label: 'ICU Beds' },
      { type: 'emergency', available: 5, total: 12, label: 'Emergency Beds' },
    ],
    equipment: [
      { name: 'Ventilators', available: 12, total: 18, icon: 'wind' },
      { name: 'Defibrillators', available: 6, total: 8, icon: 'zap' },
      { name: 'ECG Machines', available: 10, total: 12, icon: 'activity' },
      { name: 'Oxygen Cylinders', available: 45, total: 60, icon: 'circle' },
    ],
    doctorsOnDuty: 5,
    totalDoctors: 8,
    currentEmergencyLoad: 7,
    maxEmergencyCapacity: 12,
  });

  const [alerts, setAlerts] = useState<AmbulanceAlert[]>([
    generateAlert(),
    generateAlert(),
  ]);

  const [doctors, setDoctors] = useState<Doctor[]>(initialDoctors);

  const [stats] = useState<EmergencyStats>({
    casesToday: 24,
    avgDoorToDoctor: 4.2,
    acceptedCases: 22,
    rejectedCases: 2,
    weeklyData: [
      { day: 'Mon', cases: 18, accepted: 17 },
      { day: 'Tue', cases: 22, accepted: 20 },
      { day: 'Wed', cases: 25, accepted: 24 },
      { day: 'Thu', cases: 20, accepted: 19 },
      { day: 'Fri', cases: 28, accepted: 26 },
      { day: 'Sat', cases: 32, accepted: 30 },
      { day: 'Sun', cases: 24, accepted: 22 },
    ],
  });

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Update ETA countdown
      setAlerts(prev => prev.map(alert => ({
        ...alert,
        eta: Math.max(0, alert.eta - 1),
      })).filter(alert => alert.status === 'pending' || alert.eta > 0));

      // Occasionally add new alert
      if (Math.random() > 0.85) {
        setAlerts(prev => [generateAlert(), ...prev].slice(0, 5));
      }

      // Update readiness score slightly
      setReadiness(prev => ({
        ...prev,
        score: Math.min(100, Math.max(50, prev.score + (Math.random() - 0.5) * 2)),
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const acceptAlert = useCallback((alertId: string) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === alertId ? { ...alert, status: 'accepted' as const } : alert
    ));
  }, []);

  const rejectAlert = useCallback((alertId: string, _reason: string) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === alertId ? { ...alert, status: 'rejected' as const } : alert
    ));
  }, []);

  const updateDoctorStatus = useCallback((doctorId: string, status: DoctorStatus) => {
    setDoctors(prev => prev.map(doc => 
      doc.id === doctorId ? { ...doc, status } : doc
    ));
    
    // Recalculate readiness
    const onDuty = doctors.filter(d => d.status === 'on_duty' || d.status === 'on_call').length;
    setReadiness(prev => ({
      ...prev,
      doctorsOnDuty: onDuty,
      score: Math.min(100, Math.max(30, prev.score + (status === 'on_duty' ? 2 : -1))),
    }));
  }, [doctors]);

  const updateBedCount = useCallback((type: 'general' | 'icu' | 'emergency', change: number) => {
    setReadiness(prev => ({
      ...prev,
      beds: prev.beds.map(bed => 
        bed.type === type 
          ? { ...bed, available: Math.max(0, Math.min(bed.total, bed.available + change)) }
          : bed
      ),
    }));
  }, []);

  return {
    readiness,
    alerts: alerts.filter(a => a.status === 'pending'),
    allAlerts: alerts,
    doctors,
    stats,
    departments,
    acceptAlert,
    rejectAlert,
    updateDoctorStatus,
    updateBedCount,
  };
}
