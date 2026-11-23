import { cva, type VariantProps } from 'class-variance-authority';
import type * as React from 'react';
import { Pressable } from 'react-native';
import { useCSSVariable } from 'uniwind';

import { cn } from '@/shared/lib/class-names/cn';
import { Icon, type IconProps } from '@/shared/ui/icon';
import { IconClassContext, TextClassContext } from '@/shared/ui/text';

const iconButtonVariants = cva(
    'size-11 shrink-0 items-center justify-center rounded-full',
    {
        variants: {
            variant: {
                default: 'border-border bg-background active:bg-surface border',
                dark: 'bg-on-dark-fill active:opacity-70',
                saved: 'bg-on-dark active:opacity-90',
            },
        },
        defaultVariants: { variant: 'default' },
    },
);

const iconColorVariants = cva('', {
    variants: {
        variant: {
            default: 'text-ink',
            dark: 'text-on-dark',
            saved: 'text-primary',
        },
    },
});

type IconButtonProps = Omit<
    React.ComponentProps<typeof Pressable>,
    'children' | 'aria-label'
> &
    VariantProps<typeof iconButtonVariants> & {
        icon: IconProps['as'];
        label: string;
        className?: string;
        pressed?: boolean;
    };

function IconButton({
    icon,
    label,
    variant = 'default',
    pressed,
    className,
    ...props
}: IconButtonProps) {
    const primary = useCSSVariable('--color-primary');
    const fill =
        variant === 'saved' && typeof primary === 'string'
            ? primary
            : undefined;

    return (
        <TextClassContext.Provider value={iconColorVariants({ variant })}>
            <IconClassContext.Provider value="size-5">
                <Pressable
                    role="button"
                    aria-label={label}
                    aria-checked={pressed}
                    className={cn(iconButtonVariants({ variant, className }))}
                    {...props}
                >
                    <Icon
                        as={icon}
                        strokeWidth={2}
                        {...(fill ? { fill, color: fill } : {})}
                    />
                </Pressable>
            </IconClassContext.Provider>
        </TextClassContext.Provider>
    );
}

export type { IconButtonProps };
export { IconButton };
