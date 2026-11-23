import { cva, type VariantProps } from 'class-variance-authority';
import type * as React from 'react';
import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import {
    IconClassContext,
    TextClassContext,
    wrapTextChildren,
} from '@/shared/ui/text';

const badgeVariants = cva(
    'shrink-0 flex-row items-center justify-center gap-1 self-start overflow-hidden rounded-sm border px-2 py-0.5',
    {
        variants: {
            variant: {
                default: 'bg-primary border-transparent',
                secondary: 'bg-secondary border-transparent',
                destructive:
                    'rounded-pill bg-loss-bg border-transparent px-2.5 py-[3px]',
                outline: 'bg-background border-transparent',
                inline: 'border-0 bg-transparent px-0 py-0 shadow-none',
                success: 'rounded-pill bg-win-bg border-transparent',
                info: 'rounded-pill bg-primary-soft border-transparent px-2.5 py-1',
                error: 'rounded-pill bg-loss-bg border-transparent',
            },
        },
        defaultVariants: { variant: 'default' },
    },
);

// Native text does not inherit from the container: these reach the label.
const badgeTextVariants = cva('text-micro shrink font-semibold', {
    variants: {
        variant: {
            default: 'text-primary-foreground',
            secondary: 'text-secondary-foreground',
            destructive: 'text-loss',
            outline: 'text-foreground',
            inline: 'text-text-muted font-medium',
            success: 'text-win',
            info: 'text-primary-text',
            error: 'text-loss',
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
