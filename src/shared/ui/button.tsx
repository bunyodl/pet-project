import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';
import { Pressable, View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Icon } from '@/shared/ui/icon';
import { Spinner } from '@/shared/ui/spinner';
import {
    IconClassContext,
    TextClassContext,
    wrapTextChildren,
} from '@/shared/ui/text';

const KIT_VARIANTS = [
    'default',
    'primary',
    'ink',
    'outline',
    'ghost',
    'danger',
    'white',
] as const;

const buttonVariants = cva(
    'shrink-0 flex-row items-center justify-center gap-2',
    {
        variants: {
            variant: {
                default: 'bg-primary active:bg-primary/90',
                primary: 'bg-primary active:bg-primary/90',
                ink: 'bg-ink active:bg-ink/90',
                outline: 'border-border bg-background active:bg-surface border',
                ghost: 'active:bg-primary-soft',
                danger: 'bg-loss active:bg-loss/90',
                white: 'bg-on-dark active:bg-on-dark/90',
                destructive: 'bg-destructive active:bg-destructive/90',
                selectable:
                    'border-border active:bg-muted border bg-transparent shadow-none',
                secondary: 'bg-secondary active:bg-secondary/80',
                text: 'active:opacity-70',
                link: 'active:opacity-70',
                muted: 'bg-muted active:bg-accent',
            },
            size: {
                default: 'h-13 px-5',
                cta: 'h-14 w-full px-5',
                sm: 'h-8 gap-1.5 rounded-md px-3',
                lg: 'h-10 rounded-md px-6',
                xl: 'h-12 px-5',
                '2xl': 'h-14 w-full px-5',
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
            disabled: { true: null, false: null },
            // Tighter padding next to an icon.
            hasIcon: { true: null, false: null },
        },
        defaultVariants: {
            variant: 'primary',
            size: 'default',
            shape: 'greyball',
            selected: false,
            disabled: false,
            hasIcon: false,
        },
        compoundVariants: [
            {
                variant: 'selectable',
                selected: true,
                className:
                    'border-prediction-select-border bg-prediction-select-bg active:bg-prediction-select-bg',
            },
            {
                variant: [...KIT_VARIANTS],
                disabled: true,
                className: 'bg-surface border-surface',
            },
            {
                variant: [
                    'destructive',
                    'selectable',
                    'secondary',
                    'text',
                    'link',
                    'muted',
                ],
                disabled: true,
                className: 'opacity-50',
            },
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
            default: 'text-on-dark',
            primary: 'text-on-dark',
            ink: 'text-on-dark',
            outline: 'text-ink',
            ghost: 'text-primary-text',
            danger: 'text-on-dark',
            white: 'text-navy',
            destructive: 'text-background',
            selectable: 'text-secondary',
            secondary: 'text-secondary-foreground',
            text: 'text-secondary',
            link: 'text-primary',
            muted: 'text-muted-foreground',
        },
        size: {
            default: 'text-body-lg font-semibold',
            cta: 'text-body-lg font-semibold tracking-[0.32px]',
            sm: 'text-sm',
            lg: 'text-base',
            xl: 'text-body-lg font-semibold',
            '2xl': 'text-body-lg font-semibold tracking-[0.32px]',
            icon: '',
            'icon-sm': '',
            'icon-lg': '',
        },
        disabled: { true: null, false: null },
    },
    compoundVariants: [
        {
            variant: [...KIT_VARIANTS],
            disabled: true,
            className: 'text-text-disabled',
        },
    ],
    defaultVariants: { variant: 'primary', size: 'default', disabled: false },
});

// Touch area 44pt on phones: the visible heights are 32 to 56.
const HIT_SLOP = {
    default: 0,
    cta: 0,
    sm: 6,
    lg: 2,
    xl: 0,
    '2xl': 0,
    icon: 4,
    'icon-sm': 6,
    'icon-lg': 2,
} as const;

type ButtonProps = Omit<React.ComponentProps<typeof Pressable>, 'children'> &
    Omit<VariantProps<typeof buttonVariants>, 'disabled'> & {
        children?: React.ReactNode;
        className?: string;
        textClassName?: string;
        hasIcon?: boolean;
        loading?: boolean;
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
    loading = false,
    hitSlop,
    disabled,
    children,
    ...props
}: ButtonProps) {
    const slop = HIT_SLOP[size ?? 'default'];
    const looksDisabled = disabled === true || props['aria-disabled'] === true;
    const label = wrapTextChildren(children, { numberOfLines: 1 });

    return (
        <TextClassContext.Provider
            value={cn(
                buttonTextVariants({
                    variant,
                    size,
                    disabled: looksDisabled,
                }),
                textClassName,
            )}
        >
            <IconClassContext.Provider value="size-[18px]">
                <Pressable
                    role="button"
                    aria-busy={loading || undefined}
                    disabled={disabled || loading}
                    hitSlop={hitSlop ?? { top: slop, bottom: slop }}
                    className={cn(
                        buttonVariants({
                            variant,
                            size,
                            shape,
                            selected,
                            disabled: looksDisabled,
                            hasIcon: hasIcon ?? hasIconChild(children),
                            className,
                        }),
                    )}
                    {...props}
                >
                    {loading ? (
                        <>
                            <View
                                aria-hidden
                                className="flex-row items-center justify-center gap-2 opacity-0"
                            >
                                {label}
                            </View>
                            <View className="absolute inset-0 items-center justify-center">
                                <Spinner className="size-[18px]" />
                            </View>
                        </>
                    ) : (
                        label
                    )}
                </Pressable>
            </IconClassContext.Provider>
        </TextClassContext.Provider>
    );
}

export type { ButtonProps };
export { Button, buttonTextVariants, buttonVariants };
