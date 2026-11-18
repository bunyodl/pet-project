import { cva, type VariantProps } from 'class-variance-authority';
import type * as React from 'react';
import { View } from 'react-native';

import {
    IconClassContext,
    TextClassContext,
    wrapTextChildren,
} from '@/shared/ui/text';
import { cn } from '@/shared/utils/cn';

const badgeVariants = cva(
    'shrink-0 flex-row items-center justify-center gap-1 self-start overflow-hidden rounded-md border px-2 py-0.5',
    {
        variants: {
            variant: {
                default: 'bg-primary border-transparent',
                secondary: 'bg-secondary border-transparent',
                destructive:
                    'border-destructive-strong bg-destructive-strong/10 rounded-[20px] px-2.5 py-[3px]',
                outline: 'bg-background border-transparent',
                inline: 'border-0 bg-transparent px-0 py-0 shadow-none',
                success:
                    'badge-success overflow-visible rounded-full border-transparent px-2 py-0.5',
                info: 'bg-primary/10 rounded-full border-transparent px-2.5 py-1',
                error: 'badge-error overflow-visible rounded-full border-transparent px-2 py-0.5',
            },
        },
        defaultVariants: { variant: 'default' },
    },
);

// Native text does not inherit from the container: these reach the label.
const badgeTextVariants = cva('shrink text-xs font-medium', {
    variants: {
        variant: {
            default: 'text-primary-foreground',
            secondary: 'text-secondary-foreground',
            destructive: 'text-destructive-strong',
            outline: 'text-foreground',
            inline: 'text-muted-foreground font-medium',
            success: 'text-badge-glow-foreground font-bold',
            info: 'text-primary',
            error: 'text-badge-glow-foreground font-bold',
        },
    },
    defaultVariants: { variant: 'default' },
});

type BadgeProps = React.ComponentProps<typeof View> &
    VariantProps<typeof badgeVariants> & {
        className?: string;
        textClassName?: string;
    };

function Badge({
    className,
    textClassName,
    variant,
    children,
    ...props
}: BadgeProps) {
    return (
        <TextClassContext.Provider
            value={cn(badgeTextVariants({ variant }), textClassName)}
        >
            <IconClassContext.Provider
                value={variant === 'inline' ? 'size-4' : 'size-3'}
            >
                <View
                    className={cn(badgeVariants({ variant }), className)}
                    {...props}
                >
                    {wrapTextChildren(children, { numberOfLines: 1 })}
                </View>
            </IconClassContext.Provider>
        </TextClassContext.Provider>
    );
}

export type { BadgeProps };
export { Badge, badgeTextVariants, badgeVariants };
