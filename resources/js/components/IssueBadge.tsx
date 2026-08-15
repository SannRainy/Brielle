export type IssueStatus = 'open' | 'in_progress' | 'resolved' | 'closed';
export type IssuePriority = 'low' | 'medium' | 'high' | 'critical';

export const statusMeta: Record<IssueStatus, { label: string; badge: string; dot: string }> = {
    open: { label: 'Open', badge: 'border-info/20 bg-skywash text-info', dot: 'bg-info' },
    in_progress: { label: 'In progress', badge: 'border-rust/20 bg-rust-soft text-rust', dot: 'bg-rust' },
    resolved: { label: 'Resolved', badge: 'border-success/20 bg-success-soft text-success', dot: 'bg-success' },
    closed: { label: 'Closed', badge: 'border-muted/20 bg-cream text-muted', dot: 'bg-muted' },
};

export const priorityMeta: Record<IssuePriority, { label: string; badge: string; text: string }> = {
    low: { label: 'Low', badge: 'border-info/20 bg-skywash text-info', text: 'text-info' },
    medium: { label: 'Medium', badge: 'border-warning/20 bg-warning-soft text-warning', text: 'text-warning' },
    high: { label: 'High', badge: 'border-rust/20 bg-rust-soft text-rust', text: 'text-rust' },
    critical: { label: 'Critical', badge: 'border-danger/20 bg-danger-soft text-danger', text: 'text-danger' },
};

export function StatusBadge({ status, compact = false }: { status: IssueStatus; compact?: boolean }) {
    const meta = statusMeta[status];
    return (
        <span
            className={`inline-flex items-center border font-semibold tracking-wide uppercase ${meta.badge} ${compact ? 'px-2.5 py-1 text-[10px]' : 'px-3 py-1.5 text-xs'}`}
        >
            {meta.label}
        </span>
    );
}

export function PriorityBadge({ priority, variant = 'badge' }: { priority: IssuePriority; variant?: 'badge' | 'text' }) {
    const meta = priorityMeta[priority];
    if (variant === 'text') return <span className={`text-[10px] font-semibold tracking-wide uppercase ${meta.text}`}>{meta.label}</span>;
    return (
        <span className={`inline-flex items-center border px-2.5 py-1 text-[10px] font-semibold tracking-wide uppercase ${meta.badge}`}>
            {meta.label}
        </span>
    );
}

export function StatusDot({ status, className = '' }: { status: IssueStatus; className?: string }) {
    return <span className={`inline-block h-2.5 w-2.5 shrink-0 rounded-full ${statusMeta[status].dot} ${className}`} />;
}
