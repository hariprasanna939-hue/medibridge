import { cn } from '@/lib/utils';

interface ReadinessScoreProps {
  score: number;
}

export function ReadinessScore({ score }: ReadinessScoreProps) {
  const getScoreColor = () => {
    if (score >= 80) return 'text-success';
    if (score >= 60) return 'text-warning';
    return 'text-danger';
  };

  const getScoreLabel = () => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    if (score >= 40) return 'Moderate';
    return 'Critical';
  };

  const strokeDashoffset = 100 - score;

  return (
    <div className="card-stat flex flex-col items-center justify-center p-6">
      <p className="text-sm font-medium text-muted-foreground mb-4">AI Readiness Score</p>
      
      <div className="relative w-32 h-32">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
          <circle
            cx="18"
            cy="18"
            r="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-muted"
          />
          <circle
            cx="18"
            cy="18"
            r="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="100"
            strokeDashoffset={strokeDashoffset}
            className={cn("transition-all duration-1000", getScoreColor())}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={cn("text-3xl font-bold", getScoreColor())}>
            {Math.round(score)}
          </span>
          <span className="text-xs text-muted-foreground">/ 100</span>
        </div>
      </div>

      <p className={cn("text-sm font-medium mt-4", getScoreColor())}>
        {getScoreLabel()}
      </p>
      <p className="text-xs text-muted-foreground mt-1">Hospital Readiness</p>
    </div>
  );
}
