import { cn } from '@/lib/utils';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

const buttonVariants = cva(
    'inline-flex items-center justify-center whitespace-nowrap text-[10px] font-semibold uppercase tracking-[.14em] transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50',
    {
        variants: {
            variant: {
                default: 'bg-ink text-paper hover:bg-rust',
                destructive: 'border border-danger/25 bg-danger-soft text-danger hover:bg-danger/15',
                outline: 'border border-ink/20 bg-paper/0 text-ink hover:border-ink hover:bg-ink hover:text-paper',
                secondary: 'border border-ink/10 bg-cream text-ink hover:border-ink/30',
                ghost: 'text-ink/60 hover:bg-ink/5 hover:text-ink',
                link: 'text-rust underline-offset-4 hover:underline',
            },
            size: {
                default: 'h-11 px-4 py-2',
                sm: 'h-9 px-3',
                lg: 'h-13 px-6',
                icon: 'h-10 w-10',
            },
        },
        defaultVariants: {
            variant: 'default',
            size: 'default',
        },
    },
);

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
    asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
});
Button.displayName = 'Button';

export { Button, buttonVariants };
