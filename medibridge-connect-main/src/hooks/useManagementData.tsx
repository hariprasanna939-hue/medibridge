import { useState, useEffect } from 'react';
import { 
  PolicyRule, 
  AuditLogEntry, 
  DepartmentScore, 
  NetworkHospital, 
  FinancialMetrics,
  ManagementKPI,
  SurgeMode 
} from '@/types/hospital';

// Generate mock audit log entries
const generateAuditLogs = (): AuditLogEntry[] => {
  const now = new Date();
  const entries: AuditLogEntry[] = [
    {
      id: '1',
      timestamp: new Date(now.getTime() - 5 * 60000),
      action: 'Critical patient accepted',
      user: 'Dr. Priya Sharma',
      department: 'Emergency',
      details: 'Ambulance TN-108-4521, cardiac arrest case',
      type: 'emergency_accept'
    },
    {
      id: '2',
      timestamp: new Date(now.getTime() - 12 * 60000),
      action: 'ICU bed status updated',
      user: 'Nurse Rekha',
      department: 'ICU',
      details: 'Bed ICU-04 marked as occupied',
      type: 'bed_update'
    },
    {
      id: '3',
      timestamp: new Date(now.getTime() - 25 * 60000),
      action: 'Emergency rejected',
      user: 'Dr. Arun Kumar',
      department: 'Trauma',
      details: 'No trauma surgeon available, routed to Apollo',
      type: 'emergency_reject'
    },
    {
      id: '4',
      timestamp: new Date(now.getTime() - 45 * 60000),
      action: 'Doctor marked as On Call',
      user: 'Dr. Meena Krishnan',
      department: 'Cardiology',
      details: 'Available for emergency consult',
      type: 'doctor_status'
    },
    {
      id: '5',
      timestamp: new Date(now.getTime() - 60 * 60000),
      action: 'Surge mode activated',
      user: 'Admin: Vijay Rajan',
      department: 'Administration',
      details: 'High Load mode enabled due to accident influx',
      type: 'mode_change'
    },
    {
      id: '6',
      timestamp: new Date(now.getTime() - 90 * 60000),
      action: 'Policy rule modified',
      user: 'Admin: Dr. Sundar',
      department: 'Management',
      details: 'ICU threshold changed from 80% to 85%',
      type: 'policy_change'
    },
    {
      id: '7',
      timestamp: new Date(now.getTime() - 120 * 60000),
      action: 'Patient accepted',
      user: 'Dr. Lakshmi Nair',
      department: 'Neurology',
      details: 'Stroke case, golden hour protocol initiated',
      type: 'emergency_accept'
    },
    {
      id: '8',
      timestamp: new Date(now.getTime() - 150 * 60000),
      action: 'General bed released',
      user: 'Nurse Fatima',
      department: 'General Ward',
      details: 'Patient discharged, bed GW-12 available',
      type: 'bed_update'
    }
  ];
  return entries;
};

// Default policy rules
const defaultPolicies: PolicyRule[] = [
  {
    id: 'p1',
    name: 'ICU Overload Protection',
    condition: 'ICU utilization > 85%',
    action: 'Auto-reject critical trauma, route to sister hospital',
    enabled: true,
    priority: 'high'
  },
  {
    id: 'p2',
    name: 'Night Shift Protocol',
    condition: 'Time between 10PM - 6AM',
    action: 'Limited department acceptance (Emergency + ICU only)',
    enabled: true,
    priority: 'medium'
  },
  {
    id: 'p3',
    name: 'Surge Mode Routing',
    condition: 'Surge mode = ON',
    action: 'Accept only life-threatening cases',
    enabled: false,
    priority: 'high'
  },
  {
    id: 'p4',
    name: 'Doctor Shortage Alert',
    condition: 'Available doctors < 3 per department',
    action: 'Notify management + pause non-critical admissions',
    enabled: true,
    priority: 'medium'
  },
  {
    id: 'p5',
    name: 'Equipment Check',
    condition: 'Ventilators available < 2',
    action: 'Route ventilator-dependent cases to partner hospital',
    enabled: true,
    priority: 'high'
  }
];

// Department scores
const departmentScores: DepartmentScore[] = [
  {
    department: 'Emergency',
    responseTime: 180,
    acceptanceRatio: 92,
    delayReasons: ['Staff handover', 'Equipment prep'],
    score: 88
  },
  {
    department: 'ICU',
    responseTime: 240,
    acceptanceRatio: 85,
    delayReasons: ['Bed cleaning', 'Previous patient transfer'],
    score: 76
  },
  {
    department: 'Cardiology',
    responseTime: 210,
    acceptanceRatio: 88,
    delayReasons: ['Specialist availability'],
    score: 82
  },
  {
    department: 'Neurology',
    responseTime: 300,
    acceptanceRatio: 78,
    delayReasons: ['CT scan queue', 'Doctor rounds'],
    score: 68
  },
  {
    department: 'Trauma',
    responseTime: 150,
    acceptanceRatio: 95,
    delayReasons: [],
    score: 94
  }
];

// Network hospitals
const networkHospitals: NetworkHospital[] = [
  {
    id: 'h1',
    name: 'Apollo Hospital - Greams Road',
    distance: 8.5,
    icuAvailable: 12,
    generalAvailable: 45,
    emergencyAvailable: 8,
    readinessScore: 89,
    canAcceptTransfer: true
  },
  {
    id: 'h2',
    name: 'MIOT International',
    distance: 15.2,
    icuAvailable: 6,
    generalAvailable: 28,
    emergencyAvailable: 4,
    readinessScore: 72,
    canAcceptTransfer: true
  },
  {
    id: 'h3',
    name: 'Fortis Malar Hospital',
    distance: 12.0,
    icuAvailable: 2,
    generalAvailable: 18,
    emergencyAvailable: 2,
    readinessScore: 58,
    canAcceptTransfer: false
  }
];

export function useManagementData() {
  const [surgeMode, setSurgeMode] = useState<SurgeMode>('normal');
  const [policies, setPolicies] = useState<PolicyRule[]>(defaultPolicies);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(generateAuditLogs());

  const [kpis, setKpis] = useState<ManagementKPI>({
    totalEmergencyLoad: 24,
    bedUtilization: 78,
    icuUtilization: 85,
    avgDoorToDoctor: 4.2,
    ambulancesEnRoute: 3,
    readinessIndex: 82
  });

  const [financialMetrics] = useState<FinancialMetrics>({
    icuOccupancyRevenue: 485000,
    emergencyOverflowLoss: 125000,
    routingEfficiency: 87,
    staffOvertimePrediction: 12,
    dailyRevenueProjection: 2850000
  });

  // Toggle policy rule
  const togglePolicy = (ruleId: string) => {
    setPolicies(prev => prev.map(p => 
      p.id === ruleId ? { ...p, enabled: !p.enabled } : p
    ));

    // Add audit log
    const policy = policies.find(p => p.id === ruleId);
    if (policy) {
      const newLog: AuditLogEntry = {
        id: `log-${Date.now()}`,
        timestamp: new Date(),
        action: `Policy ${policy.enabled ? 'disabled' : 'enabled'}: ${policy.name}`,
        user: 'Admin',
        department: 'Management',
        details: policy.condition,
        type: 'policy_change'
      };
      setAuditLogs(prev => [newLog, ...prev]);
    }
  };

  // Change surge mode
  const changeSurgeMode = (mode: SurgeMode) => {
    setSurgeMode(mode);
    
    // Add audit log
    const newLog: AuditLogEntry = {
      id: `log-${Date.now()}`,
      timestamp: new Date(),
      action: `Surge mode changed to ${mode.replace('_', ' ').toUpperCase()}`,
      user: 'Admin',
      department: 'Management',
      details: mode === 'normal' ? 'Standard operations' : mode === 'high_load' ? 'Limited acceptance' : 'Life-threat only',
      type: 'mode_change'
    };
    setAuditLogs(prev => [newLog, ...prev]);

    // Enable surge policy if not normal
    if (mode !== 'normal') {
      setPolicies(prev => prev.map(p => 
        p.id === 'p3' ? { ...p, enabled: true } : p
      ));
    }
  };

  // Simulate real-time KPI updates
  useEffect(() => {
    const interval = setInterval(() => {
      setKpis(prev => ({
        ...prev,
        totalEmergencyLoad: Math.max(15, Math.min(40, prev.totalEmergencyLoad + Math.floor(Math.random() * 3) - 1)),
        ambulancesEnRoute: Math.max(0, Math.min(8, prev.ambulancesEnRoute + Math.floor(Math.random() * 3) - 1)),
        avgDoorToDoctor: +(Math.max(2, Math.min(8, prev.avgDoorToDoctor + (Math.random() - 0.5) * 0.5))).toFixed(1)
      }));
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  return {
    surgeMode,
    changeSurgeMode,
    policies,
    togglePolicy,
    auditLogs,
    kpis,
    financialMetrics,
    departmentScores,
    networkHospitals
  };
}
