import { cva, type VariantProps } from 'class-variance-authority';
import type { ReactNode } from 'react';
import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Icon, type IconProps } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

const tileVariants = cva(
    'greyball-tile-border size-16 items-center justify-center',
    {
        variants: {
            tone: { default: 'bg-surface', error: 'bg-loss-bg' },
        },
        defaultVariants: { tone: 'default' },
    },
);

type EmptyStateProps = VariantProps<typeof tileVariants> & {
    icon: IconProps['as'];
    title: string;
    message: string;
    children?: ReactNode;
    className?: string;
};

function EmptyState({
    icon,
    title,
    message,
    tone,
    children,
    className,
}: EmptyStateProps) {
    return (
        <View className={cn('items-center gap-2.5 p-6', className)}>
            <View className={tileVariants({ tone })}>
                <Icon
                    as={icon}
                    strokeWidth={1.8}
                    className={cn(
                        'size-7',
                        tone === 'error' ? 'text-loss' : 'text-text-muted',
                    )}
                />
            </View>
            <Text className="text-card-title text-center font-semibold">
                {title}
            </Text>
            <Text className="text-body text-text-muted text-center">
                {message}
            </Text>
            {children ? (
                <View className="mt-2 w-full gap-2">{children}</View>
            ) : null}
        </View>
    );
}

export type { EmptyStateProps };
export { EmptyState };
