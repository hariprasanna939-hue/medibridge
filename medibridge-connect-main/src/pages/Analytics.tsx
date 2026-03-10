import { useMockData } from '@/hooks/useMockData';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { StatsCard } from '@/components/analytics/StatsCard';
import { WeeklyChart } from '@/components/analytics/WeeklyChart';
import { Activity, Clock, CheckCircle, XCircle, TrendingUp } from 'lucide-react';

export default function Analytics() {
  const { stats } = useMockData();

  const acceptanceRate = Math.round((stats.acceptedCases / stats.casesToday) * 100);

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Page header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">Analytics & History</h1>
          <p className="text-muted-foreground">Performance metrics and emergency case statistics</p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard
            title="Cases Today"
            value={stats.casesToday}
            subtitle="Emergency cases handled"
            icon={<Activity className="w-5 h-5 text-primary" />}
            trend={{ value: 12, isPositive: true }}
          />
          <StatsCard
            title="Avg. Door-to-Doctor"
            value={`${stats.avgDoorToDoctor} min`}
            subtitle="Time to first doctor contact"
            icon={<Clock className="w-5 h-5 text-primary" />}
            trend={{ value: 8, isPositive: true }}
          />
          <StatsCard
            title="Accepted Cases"
            value={stats.acceptedCases}
            subtitle={`${acceptanceRate}% acceptance rate`}
            icon={<CheckCircle className="w-5 h-5 text-success" />}
          />
          <StatsCard
            title="Rejected Cases"
            value={stats.rejectedCases}
            subtitle="Due to capacity limits"
            icon={<XCircle className="w-5 h-5 text-danger" />}
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <WeeklyChart data={stats.weeklyData} />

          <div className="card-medical p-6">
            <h3 className="font-semibold text-foreground mb-6">Performance Summary</h3>
            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Acceptance Rate</span>
                  <span className="text-sm font-medium text-foreground">{acceptanceRate}%</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-success rounded-full transition-all duration-500"
                    style={{ width: `${acceptanceRate}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Target Response Time</span>
                  <span className="text-sm font-medium text-foreground">92%</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary rounded-full transition-all duration-500"
                    style={{ width: '92%' }}
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Bed Utilization</span>
                  <span className="text-sm font-medium text-foreground">78%</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-warning rounded-full transition-all duration-500"
                    style={{ width: '78%' }}
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-border">
                <div className="flex items-center gap-2 text-success">
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-sm font-medium">15% improvement from last week</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Audit note */}
        <div className="card-medical p-4">
          <p className="text-sm text-muted-foreground">
            <strong className="text-foreground">Audit Trail:</strong> All emergency accept/reject decisions, 
            bed status updates, and doctor availability changes are logged with timestamps for compliance.
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
}
