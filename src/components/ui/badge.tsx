import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-[2px] border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] leading-4 transition-colors focus:outline-none',
  {
    variants: {
      variant: {
        default: 'border-accent-border bg-accent-soft text-accent',
        secondary: 'border-border bg-surface-alt text-muted-foreground',
        destructive: 'border-[#fecaca] bg-[#fef2f2] text-[#991b1b]',
        outline: 'border-border-strong bg-transparent text-primary',
      },
    },
    defaultVariants: { variant: 'default' },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
