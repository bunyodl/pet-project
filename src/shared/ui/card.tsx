import { cva, type VariantProps } from 'class-variance-authority';
import type * as React from 'react';
import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { TextClassContext, wrapTextChildren } from '@/shared/ui/text';

const cardVariants = cva('flex-col gap-3 border p-4', {
    variants: {
        variant: {
            default: 'border-border bg-background rounded-xl',
            main: 'border-primary-tint-border bg-primary-tint greyball-border rounded-none',
            cancelled: 'border-border bg-surface-subtle rounded-xl border-dashed',
            dark: 'bg-navy greyball-border rounded-none border-0',
            'on-navy': 'bg-on-dark/10 border-on-dark/14',
        },
    },
    defaultVariants: { variant: 'default' },
});

type CardProps = React.ComponentProps<typeof View> & {
    className?: string;
};

function Card({ className, variant, ...props }: CardProps & VariantProps<typeof cardVariants>) {
    return (
        <TextClassContext.Provider
            value={variant === 'dark' || variant === 'on-navy' ? 'text-on-dark' : 'text-foreground'}
        >
            <View className={cn(cardVariants({ variant }), className)} {...props} />
        </TextClassContext.Provider>
    );
}

function CardHeader({ className, ...props }: CardProps) {
    return <View className={cn('flex-col gap-2', className)} {...props} />;
}

function CardTitle({
    className,
    textClassName,
    children,
    ...props
}: CardProps & { textClassName?: string }) {
    return (
        <View className={className} {...props}>
            {wrapTextChildren(children, {
                className: cn('leading-none font-semibold', textClassName),
            })}
        </View>
    );
}

function CardContent({ className, ...props }: CardProps) {
    return <View className={className} {...props} />;
}

export { Card, CardContent, CardHeader, CardTitle };
