import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';
import { Pressable } from 'react-native';

import { Icon } from '@/shared/ui/icon';
import { Spinner } from '@/shared/ui/spinner';
import {
    IconClassContext,
    TextClassContext,
    wrapTextChildren,
} from '@/shared/ui/text';
import { cn } from '@/shared/utils/cn';

const buttonVariants = cva(
    'shrink-0 flex-row items-center justify-center gap-2 disabled:opacity-50',
    {
        variants: {
            variant: {
                default: 'bg-primary active:bg-primary/90',
                destructive: 'bg-destructive active:bg-destructive/90',
                outline:
                    'border-border bg-background active:bg-accent border shadow-xs',
                selectable:
                    'border-border active:bg-muted border bg-transparent shadow-none',
                secondary: 'bg-secondary active:bg-secondary/80',
                ghost: 'active:bg-accent',
                text: 'active:opacity-70',
                link: 'active:opacity-70',
                muted: 'bg-muted active:bg-accent',
            },
            size: {
                default: 'h-9 px-4 py-2',
                sm: 'h-8 gap-1.5 rounded-md px-3',
                lg: 'h-10 rounded-md px-6',
                xl: 'h-12 px-6',
                '2xl': 'h-[56px] w-full px-6',
                icon: 'size-9',
                'icon-sm': 'size-8',
                'icon-lg': 'size-10',
            },
            shape: {
                default: 'rounded-md',
                pill: 'rounded-full',
                greyball: 'greyball-border rounded-none',
            },
            selected: { true: null, false: null },
            // Web `has-[>svg]`: tighter padding next to an icon.
            hasIcon: { true: null, false: null },
        },
        defaultVariants: {
            variant: 'default',
            size: 'default',
            shape: 'default',
            selected: false,
            hasIcon: false,
        },
        compoundVariants: [
            {
                variant: 'selectable',
                selected: true,
                className:
                    'border-prediction-select-border bg-prediction-select-bg active:bg-prediction-select-bg',
            },
            { size: 'default', hasIcon: true, className: 'px-3' },
            { size: 'sm', hasIcon: true, className: 'px-2.5' },
            { size: 'lg', hasIcon: true, className: 'px-4' },
            { size: 'xl', hasIcon: true, className: 'px-4' },
        ],
    },
);

// Native text does not inherit from the container: these reach the label.
const buttonTextVariants = cva('shrink font-medium', {
    variants: {
        variant: {
            default: 'text-primary-foreground',
            destructive: 'text-background',
            outline: 'text-foreground',
            selectable: 'text-secondary',
            secondary: 'text-secondary-foreground',
            ghost: 'text-foreground',
            text: 'text-secondary',
            link: 'text-primary',
            muted: 'text-muted-foreground',
        },
        size: {
            default: 'text-sm',
            sm: 'text-sm',
            lg: 'text-base',
            xl: 'text-base',
            '2xl': 'text-base leading-[20px] font-semibold tracking-[0.32px]',
            icon: '',
            'icon-sm': '',
            'icon-lg': '',
        },
    },
    defaultVariants: { variant: 'default', size: 'default' },
});

// Touch area 44pt on phones: the visible heights are 32 to 56.
const HIT_SLOP = {
    default: 4,
    sm: 6,
    lg: 2,
    xl: 0,
    '2xl': 0,
    icon: 4,
    'icon-sm': 6,
    'icon-lg': 2,
} as const;

type ButtonProps = Omit<React.ComponentProps<typeof Pressable>, 'children'> &
    VariantProps<typeof buttonVariants> & {
        children?: React.ReactNode;
        className?: string;
        textClassName?: string;
        hasIcon?: boolean;
    };

function hasIconChild(children: React.ReactNode) {
    return React.Children.toArray(children).some(
        child =>
            React.isValidElement(child) &&
            (child.type === Icon || child.type === Spinner),
    );
}

function Button({
    className,
    textClassName,
    variant,
    size,
    shape,
    selected,
    hasIcon,
    hitSlop,
    children,
    ...props
}: ButtonProps) {
    const slop = HIT_SLOP[size ?? 'default'];

    return (
        <TextClassContext.Provider
            value={cn(buttonTextVariants({ variant, size }), textClassName)}
        >
            <IconClassContext.Provider value="size-4">
                <Pressable
                    role="button"
                    hitSlop={hitSlop ?? { top: slop, bottom: slop }}
                    className={cn(
                        buttonVariants({
                            variant,
                            size,
                            shape,
                            selected,
                            hasIcon: hasIcon ?? hasIconChild(children),
                            className,
                        }),
                    )}
                    {...props}
                >
                    {wrapTextChildren(children, { numberOfLines: 1 })}
                </Pressable>
            </IconClassContext.Provider>
        </TextClassContext.Provider>
    );
}

export type { ButtonProps };
export { Button, buttonTextVariants, buttonVariants };
