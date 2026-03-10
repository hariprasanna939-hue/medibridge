import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { ManagementKPICard } from '@/components/management/ManagementKPICard';
import { SurgeModeControl } from '@/components/management/SurgeModeControl';
import { PolicyRulesPanel } from '@/components/management/PolicyRulesPanel';
import { ComplianceAuditLog } from '@/components/management/ComplianceAuditLog';
import { DepartmentScorecard } from '@/components/management/DepartmentScorecard';
import { FinancialMetricsCard } from '@/components/management/FinancialMetricsCard';
import { NetworkHospitalsCard } from '@/components/management/NetworkHospitalsCard';
import { useManagementData } from '@/hooks/useManagementData';
import { 
  Activity, 
  Bed, 
  Heart, 
  Clock, 
  Ambulance, 
  Brain,
  AlertCircle
} from 'lucide-react';
import { toast } from 'sonner';

export default function Management() {
  const {
    surgeMode,
    changeSurgeMode,
    policies,
    togglePolicy,
    auditLogs,
    kpis,
    financialMetrics,
    departmentScores,
    networkHospitals
  } = useManagementData();

  const handleModeChange = (mode: typeof surgeMode) => {
    changeSurgeMode(mode);
    toast.success(`Surge mode changed to ${mode.replace('_', ' ').toUpperCase()}`, {
      description: 'All departments have been notified'
    });
  };

  const handleTransfer = (hospitalId: string) => {
    const hospital = networkHospitals.find(h => h.id === hospitalId);
    toast.success(`Transfer initiated to ${hospital?.name}`, {
      description: 'Ambulance routing updated'
    });
  };

  const getKPIStatus = (value: number, thresholds: { warning: number; critical: number }) => {
    if (value >= thresholds.critical) return 'critical';
    if (value >= thresholds.warning) return 'warning';
    return 'good';
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Management Dashboard</h1>
            <p className="text-muted-foreground">Executive overview • Board-level snapshot in 30 seconds</p>
          </div>
          {surgeMode !== 'normal' && (
            <div className={`
              px-4 py-2 rounded-full text-sm font-semibold animate-pulse
              ${surgeMode === 'high_load' ? 'bg-warning text-warning-foreground' : 'bg-danger text-danger-foreground'}
            `}>
              <AlertCircle className="w-4 h-4 inline-block mr-2" />
              {surgeMode === 'high_load' ? 'HIGH LOAD MODE' : 'DISASTER MODE'}
            </div>
          )}
        </div>

        {/* KPI Cards Row */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <ManagementKPICard
            title="Emergency Load"
            value={kpis.totalEmergencyLoad}
            subtitle="cases today"
            icon={Activity}
            status={getKPIStatus(kpis.totalEmergencyLoad, { warning: 25, critical: 35 })}
            trend={{ value: 8, isPositive: false }}
          />
          <ManagementKPICard
            title="Bed Utilization"
            value={`${kpis.bedUtilization}%`}
            subtitle="all beds"
            icon={Bed}
            status={getKPIStatus(kpis.bedUtilization, { warning: 75, critical: 90 })}
          />
          <ManagementKPICard
            title="ICU Utilization"
            value={`${kpis.icuUtilization}%`}
            subtitle="critical care"
            icon={Heart}
            status={getKPIStatus(kpis.icuUtilization, { warning: 80, critical: 90 })}
            trend={{ value: 5, isPositive: false }}
          />
          <ManagementKPICard
            title="Door-to-Doctor"
            value={`${kpis.avgDoorToDoctor}m`}
            subtitle="average time"
            icon={Clock}
            status={getKPIStatus(kpis.avgDoorToDoctor, { warning: 5, critical: 8 })}
          />
          <ManagementKPICard
            title="En Route"
            value={kpis.ambulancesEnRoute}
            subtitle="ambulances"
            icon={Ambulance}
            status={getKPIStatus(kpis.ambulancesEnRoute, { warning: 5, critical: 8 })}
          />
          <ManagementKPICard
            title="AI Readiness"
            value={kpis.readinessIndex}
            subtitle="health score"
            icon={Brain}
            status={getKPIStatus(100 - kpis.readinessIndex, { warning: 30, critical: 50 })}
            trend={{ value: 3, isPositive: true }}
          />
        </div>

        {/* Surge Mode & Policies Row */}
        <div className="grid lg:grid-cols-2 gap-6">
          <SurgeModeControl 
            currentMode={surgeMode} 
            onModeChange={handleModeChange} 
          />
          <PolicyRulesPanel 
            rules={policies} 
            onToggleRule={togglePolicy} 
          />
        </div>

        {/* Financial & Network Row */}
        <div className="grid lg:grid-cols-2 gap-6">
          <FinancialMetricsCard metrics={financialMetrics} />
          <NetworkHospitalsCard 
            hospitals={networkHospitals} 
            onTransfer={handleTransfer}
          />
        </div>

        {/* Scorecards & Audit Row */}
        <div className="grid lg:grid-cols-2 gap-6">
          <DepartmentScorecard departments={departmentScores} />
          <ComplianceAuditLog entries={auditLogs} />
        </div>
      </div>
    </DashboardLayout>
  );
}
