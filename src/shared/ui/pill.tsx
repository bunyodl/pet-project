import { cva, type VariantProps } from 'class-variance-authority';
import type * as React from 'react';
import { Pressable } from 'react-native';

import { HIT_SLOP_TO_44PT } from '@/shared/config/kit/pill';
import { cn } from '@/shared/lib/class-names/cn';
import { IconClassContext, TextClassContext, wrapTextChildren } from '@/shared/ui/text';

const pillVariants = cva(
    'shrink-0 flex-row items-center justify-center gap-1.5 rounded-full px-3.5',
    {
        variants: {
            variant: {
                primary: 'bg-primary active:bg-primary/90',
                ink: 'bg-ink active:bg-ink/90',
                off: 'border-border bg-surface border active:opacity-70',
                outline: 'border-primary active:bg-primary-soft border bg-transparent',
            },
            size: {
                default: 'h-9',
                sm: 'h-[30px]',
                lg: 'h-11',
            },
            disabled: { true: null, false: null },
        },
        defaultVariants: {
            variant: 'primary',
            size: 'default',
            disabled: false,
        },
        compoundVariants: [
            {
                disabled: true,
                className: 'bg-surface border-surface',
            },
        ],
    },
);

const pillTextVariants = cva('text-caption font-semibold', {
    variants: {
        variant: {
            primary: 'text-on-dark',
            ink: 'text-on-dark',
            off: 'text-ink',
            outline: 'text-primary-text',
        },
        disabled: { true: 'text-text-disabled', false: null },
    },
    defaultVariants: { variant: 'primary', disabled: false },
});

type PillProps = Omit<React.ComponentProps<typeof Pressable>, 'children'> &
    Omit<VariantProps<typeof pillVariants>, 'disabled'> & {
        children?: React.ReactNode;
        className?: string;
        textClassName?: string;
        pressed?: boolean;
    };

function Pill({
    className,
    textClassName,
    variant,
    size,
    pressed,
    hitSlop,
    disabled,
    children,
    ...props
}: PillProps) {
    const slop = HIT_SLOP_TO_44PT[size ?? 'default'];
    const looksDisabled = disabled === true || props['aria-disabled'] === true;

    return (
        <TextClassContext.Provider
            value={cn(pillTextVariants({ variant, disabled: looksDisabled }), textClassName)}
        >
            <IconClassContext.Provider value="size-4">
                <Pressable
                    role="button"
                    aria-checked={pressed}
                    disabled={disabled}
                    hitSlop={hitSlop ?? { top: slop, bottom: slop }}
                    className={cn(
                        pillVariants({
                            variant,
                            size,
                            disabled: looksDisabled,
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

export type { PillProps };
export { Pill };
