import { Settings, ToggleLeft, ToggleRight } from 'lucide-react';
import { PolicyRule } from '@/types/hospital';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface PolicyRulesPanelProps {
  rules: PolicyRule[];
  onToggleRule: (ruleId: string) => void;
}

export function PolicyRulesPanel({ rules, onToggleRule }: PolicyRulesPanelProps) {
  const priorityColors = {
    low: 'bg-muted text-muted-foreground',
    medium: 'bg-warning-light text-warning',
    high: 'bg-danger-light text-danger'
  };

  return (
    <div className="card-stat">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <Settings className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Auto-Decision Policies</h3>
            <p className="text-xs text-muted-foreground">Rules execute automatically</p>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {rules.map((rule) => (
          <div 
            key={rule.id}
            className={cn(
              "p-4 rounded-xl border transition-all",
              rule.enabled 
                ? "bg-accent/30 border-primary/30" 
                : "bg-muted/30 border-border opacity-60"
            )}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-medium text-foreground text-sm">{rule.name}</h4>
                  <span className={cn(
                    "text-xs px-2 py-0.5 rounded-full font-medium",
                    priorityColors[rule.priority]
                  )}>
                    {rule.priority}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mb-2">
                  <span className="font-medium">IF:</span> {rule.condition}
                </p>
                <p className="text-xs text-primary">
                  <span className="font-medium">THEN:</span> {rule.action}
                </p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="shrink-0"
                onClick={() => onToggleRule(rule.id)}
              >
                {rule.enabled ? (
                  <ToggleRight className="w-6 h-6 text-success" />
                ) : (
                  <ToggleLeft className="w-6 h-6 text-muted-foreground" />
                )}
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
