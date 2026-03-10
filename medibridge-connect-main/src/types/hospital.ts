export type UserRole = 'admin' | 'doctor' | 'control_room';

export type Severity = 'low' | 'medium' | 'high' | 'critical';

export type DoctorStatus = 'on_duty' | 'busy' | 'on_call' | 'off_duty';

export type SurgeMode = 'normal' | 'high_load' | 'disaster';

export interface User {
  id: string;
  hospitalId: string;
  hospitalName: string;
  role: UserRole;
  name: string;
}

export interface BedStatus {
  type: 'general' | 'icu' | 'emergency';
  available: number;
  total: number;
  label: string;
}

export interface Equipment {
  name: string;
  available: number;
  total: number;
  icon: string;
}

export interface Doctor {
  id: string;
  name: string;
  department: string;
  status: DoctorStatus;
  specialty: string;
}

export interface AmbulanceAlert {
  id: string;
  patientCondition: string;
  severity: Severity;
  eta: number; // minutes
  requiredFacilities: string[];
  patientInfo: {
    name?: string;
    age?: number;
    gender?: 'male' | 'female' | 'other';
    emergencyType: string;
  };
  ambulanceId: string;
  timestamp: Date;
  status: 'pending' | 'accepted' | 'rejected';
}

export interface EmergencyStats {
  casesToday: number;
  avgDoorToDoctor: number; // minutes
  acceptedCases: number;
  rejectedCases: number;
  weeklyData: { day: string; cases: number; accepted: number }[];
}

export interface HospitalReadiness {
  score: number;
  beds: BedStatus[];
  equipment: Equipment[];
  doctorsOnDuty: number;
  totalDoctors: number;
  currentEmergencyLoad: number;
  maxEmergencyCapacity: number;
}

// Management Dashboard Types
export interface PolicyRule {
  id: string;
  name: string;
  condition: string;
  action: string;
  enabled: boolean;
  priority: 'low' | 'medium' | 'high';
}

export interface AuditLogEntry {
  id: string;
  timestamp: Date;
  action: string;
  user: string;
  department: string;
  details: string;
  type: 'bed_update' | 'emergency_accept' | 'emergency_reject' | 'doctor_status' | 'policy_change' | 'mode_change';
}

export interface DepartmentScore {
  department: string;
  responseTime: number; // seconds
  acceptanceRatio: number; // percentage
  delayReasons: string[];
  score: number;
}

export interface NetworkHospital {
  id: string;
  name: string;
  distance: number; // km
  icuAvailable: number;
  generalAvailable: number;
  emergencyAvailable: number;
  readinessScore: number;
  canAcceptTransfer: boolean;
}

export interface FinancialMetrics {
  icuOccupancyRevenue: number;
  emergencyOverflowLoss: number;
  routingEfficiency: number; // percentage
  staffOvertimePrediction: number; // hours
  dailyRevenueProjection: number;
}

export interface ManagementKPI {
  totalEmergencyLoad: number;
  bedUtilization: number;
  icuUtilization: number;
  avgDoorToDoctor: number;
  ambulancesEnRoute: number;
  readinessIndex: number;
}
