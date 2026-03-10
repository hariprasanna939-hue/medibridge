import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { InsightCard, InsightStatus } from '@/components/dashboard/InsightCard';
import {
  Activity,
  Bed,
  Ambulance,
  Stethoscope,
  Users,
  FlaskConical,
  GitMerge,
  Siren,
  DoorOpen,
  UserX,
  FileCheck,
  Globe
} from 'lucide-react';

export default function Dashboard() {
  const insights = [
    {
      title: "Emergency Load",
      value: "92%",
      subtitle: "Full Capacity",
      status: "critical" as InsightStatus,
      insight: "Emergency intake rising faster than discharge rate for the last 30 minutes.",
      action: "Enable High Load Mode",
      icon: <Activity className="w-5 h-5" />
    },
    {
      title: "Bed & ICU Availability",
      value: "4 / 45",
      subtitle: "Beds Available",
      status: "critical" as InsightStatus,
      insight: "At current intake, ICU expected to reach full capacity in ~40 minutes.",
      action: "Redirect non-critical cases",
      icon: <Bed className="w-5 h-5" />
    },
    {
      title: "Ambulance Arrival",
      value: "2",
      subtitle: "En Route (< 12m)",
      status: "critical" as InsightStatus,
      insight: "Two critical cases arriving within 12 minutes; current ICU buffer insufficient.",
      action: "Activate surge protocol",
      icon: <Ambulance className="w-5 h-5" />
    },
    {
      title: "AI Patient Severity",
      value: "High Risk",
      subtitle: "+25% Critical",
      status: "warning" as InsightStatus,
      insight: "Critical trauma cases increased by 25% compared to last hour.",
      action: "Review triage buffer",
      icon: <Stethoscope className="w-5 h-5" />
    },
    {
      title: "Doctors On Duty",
      value: "18 / 24",
      subtitle: "6 Off Duty",
      status: "critical" as InsightStatus,
      insight: "Night shift active; effective staff capacity reduced by 30%.",
      action: "Manage Roster",
      icon: <Users className="w-5 h-5" />
    },
    {
      title: "Lab & Diagnostics",
      value: "Delayed",
      subtitle: "14 Pending",
      status: "warning" as InsightStatus,
      insight: "Blood report turnaround exceeding safe limit for trauma cases.",
      action: "Escalate lab priority",
      icon: <FlaskConical className="w-5 h-5" />
    },
    {
      title: "Dept. Coordination",
      value: "Bottleneck",
      subtitle: "Pharmacy",
      status: "warning" as InsightStatus,
      insight: "Pharmacy clearance delaying discharge for 3 emergency cases.",
      action: "Message Pharmacy Lead",
      icon: <GitMerge className="w-5 h-5" />
    },
    {
      title: "Emergency vs Normal",
      value: "Mixed",
      subtitle: "Queue Anomaly",
      status: "warning" as InsightStatus,
      insight: "2 critical cases currently queued behind non-urgent OPD patients.",
      action: "Auto-prioritize queue",
      icon: <Siren className="w-5 h-5" />
    },
    {
      title: "Discharge Flow",
      value: "+1.4 Hrs",
      subtitle: "Delay Avg",
      status: "warning" as InsightStatus,
      insight: "Discharge cycle exceeding target by 1.4 hours due to insurance delay.",
      action: "Contact Insurer",
      icon: <DoorOpen className="w-5 h-5" />
    },
    {
      title: "Visitor Control",
      value: "High",
      subtitle: "Density Risk",
      status: "critical" as InsightStatus,
      insight: "Emergency ward visitor density exceeds hygiene threshold.",
      action: "Restrict Visitor Entry",
      icon: <UserX className="w-5 h-5" />
    },
    {
      title: "Compliance & Audit",
      value: "Review",
      subtitle: "3 Overrides",
      status: "warning" as InsightStatus,
      insight: "3 AI recommendations overridden in last hour – review required.",
      action: "Review Audit Log",
      icon: <FileCheck className="w-5 h-5" />
    },
    {
      title: "Global Hospital Mode",
      value: "High Load",
      subtitle: "Active",
      status: "critical" as InsightStatus,
      insight: "High Load Mode active – non-critical admissions restricted.",
      action: "Manage Protocols",
      icon: <Globe className="w-5 h-5" />
    }
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8 p-2">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 animate-in fade-in slide-in-from-top-4 duration-500">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">
              Command Center
            </h1>
            <p className="text-muted-foreground mt-2 max-w-2xl text-lg">
              AI-driven insights for real-time operational decision support.
            </p>
          </div>
          <div className="flex gap-2">
            <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500"></span>
            </span>
            <span className="text-sm font-medium text-rose-500">Live Updates Active</span>
          </div>
        </div>

        {/* Insights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {insights.map((item, index) => (
            <InsightCard
              key={index}
              title={item.title}
              value={item.value}
              subtitle={item.subtitle}
              status={item.status}
              insight={item.insight}
              action={item.action}
              icon={item.icon}
              delay={index * 50}
            />
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
