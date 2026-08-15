import { cn } from '@/lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

const badgeVariants = cva(
    'inline-flex items-center border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[.1em] transition-colors focus:outline-none focus:ring-2 focus:ring-ink focus:ring-offset-2',
    {
        variants: {
            variant: {
                default: 'border-ink/15 bg-ink text-paper hover:bg-rust',
                secondary: 'border-ink/10 bg-cream text-ink hover:border-ink/25',
                destructive: 'border-danger/20 bg-danger-soft text-danger hover:bg-danger/15',
                outline: 'border-ink/20 bg-paper/0 text-ink',
            },
        },
        defaultVariants: {
            variant: 'default',
        },
    },
);

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
    return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
