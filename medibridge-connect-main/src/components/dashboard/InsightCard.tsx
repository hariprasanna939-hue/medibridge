import { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Brain, ArrowRight, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

export type InsightStatus = 'stable' | 'warning' | 'critical' | 'neutral';

interface InsightCardProps {
    title: string;
    value: string | ReactNode;
    subtitle?: string;
    status?: InsightStatus;
    trend?: string;
    trendDirection?: 'up' | 'down' | 'neutral';
    insight: string;
    action?: string;
    onAction?: () => void;
    icon?: ReactNode;
    className?: string;
    delay?: number;
}

export function InsightCard({
    title,
    value,
    subtitle,
    status = 'neutral',
    trend,
    trendDirection,
    insight,
    action,
    onAction,
    icon,
    className,
    delay = 0,
}: InsightCardProps) {

    const getStatusColor = (s: InsightStatus) => {
        switch (s) {
            case 'stable': return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20';
            case 'warning': return 'text-amber-500 bg-amber-500/10 border-amber-500/20';
            case 'critical': return 'text-rose-500 bg-rose-500/10 border-rose-500/20';
            default: return 'text-primary bg-primary/10 border-primary/20';
        }
    };

    const getGradient = (s: InsightStatus) => {
        switch (s) {
            case 'stable': return 'insight-gradient-stable';
            case 'warning': return 'insight-gradient-warning';
            case 'critical': return 'insight-gradient-critical';
            default: return 'bg-card';
        }
    };

    const getStatusIcon = (s: InsightStatus) => {
        switch (s) {
            case 'stable': return <CheckCircle className="w-4 h-4" />;
            case 'warning': return <Clock className="w-4 h-4" />;
            case 'critical': return <AlertTriangle className="w-4 h-4" />;
            default: return null;
        }
    };

    return (
        <div
            className={cn(
                "glass-card rounded-2xl p-5 flex flex-col gap-4 transition-all duration-300 hover:scale-[1.02] animate-in fade-in slide-in-from-bottom-4 fill-mode-backwards",
                className
            )}
            style={{ animationDelay: `${delay}ms` }}
        >
            {/* Header */}
            <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                    {icon && (
                        <div className={cn("p-2 rounded-xl", getStatusColor(status))}>
                            {icon}
                        </div>
                    )}
                    <div>
                        <h3 className="font-medium text-muted-foreground text-sm">{title}</h3>
                        <div className="flex items-baseline gap-2">
                            <span className="text-2xl font-bold text-foreground tracking-tight">
                                {value}
                            </span>
                            {subtitle && <span className="text-xs text-muted-foreground">{subtitle}</span>}
                        </div>
                    </div>
                </div>
                <div className={cn("px-2 py-1 rounded-full text-xs font-medium border flex items-center gap-1.5", getStatusColor(status))}>
                    {getStatusIcon(status)}
                    <span className="capitalize">{status}</span>
                </div>
            </div>

            {/* Insight Section */}
            <div className={cn("rounded-xl p-3 border text-sm relative overflow-hidden", getGradient(status))}>
                <div className="flex gap-2">
                    <Brain className="w-4 h-4 mt-0.5 shrink-0 opacity-70" />
                    <p className="font-medium leading-relaxed">
                        {insight}
                    </p>
                </div>
            </div>

            {/* Suggested Action (Optional) */}
            {action && (
                <div className="mt-auto pt-2">
                    <Button
                        variant="outline"
                        className="w-full justify-between group hover:bg-primary hover:text-primary-foreground border-primary/20"
                        onClick={onAction}
                    >
                        <span className="text-xs font-medium">{action}</span>
                        <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                    </Button>
                </div>
            )}
        </div>
    );
}
