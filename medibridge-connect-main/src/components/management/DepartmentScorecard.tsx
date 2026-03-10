import { Award, TrendingUp, Clock, CheckCircle } from 'lucide-react';
import { DepartmentScore } from '@/types/hospital';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';

interface DepartmentScorecardProps {
  departments: DepartmentScore[];
}

export function DepartmentScorecard({ departments }: DepartmentScorecardProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-success';
    if (score >= 60) return 'text-warning';
    return 'text-danger';
  };

  const getScoreBg = (score: number) => {
    if (score >= 80) return 'bg-success';
    if (score >= 60) return 'bg-warning';
    return 'bg-danger';
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  return (
    <div className="card-stat">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
          <Award className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground">SLA & Performance Scorecards</h3>
          <p className="text-xs text-muted-foreground">Department-wise performance</p>
        </div>
      </div>

      <div className="space-y-4">
        {departments.map((dept) => (
          <div 
            key={dept.department}
            className="p-4 rounded-xl border border-border bg-card hover:shadow-[var(--shadow-soft)] transition-all"
          >
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-semibold text-foreground">{dept.department}</h4>
              <div className={cn(
                "text-2xl font-bold",
                getScoreColor(dept.score)
              )}>
                {dept.score}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-3">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Avg Response</p>
                  <p className="text-sm font-semibold text-foreground">
                    {formatTime(dept.responseTime)}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Acceptance</p>
                  <p className="text-sm font-semibold text-foreground">
                    {dept.acceptanceRatio}%
                  </p>
                </div>
              </div>
            </div>

            <div className="mb-2">
              <Progress 
                value={dept.score} 
                className="h-2"
              />
            </div>

            {dept.delayReasons.length > 0 && (
              <div className="mt-3 pt-3 border-t border-border">
                <p className="text-xs text-muted-foreground mb-1">Top delay reasons:</p>
                <div className="flex flex-wrap gap-1">
                  {dept.delayReasons.slice(0, 2).map((reason, idx) => (
                    <span 
                      key={idx}
                      className="text-xs px-2 py-0.5 bg-muted rounded-full text-muted-foreground"
                    >
                      {reason}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
