import { cva, type VariantProps } from 'class-variance-authority';
import CircleAlert from 'lucide-react-native/icons/circle-alert';
import WifiOff from 'lucide-react-native/icons/wifi-off';
import X from 'lucide-react-native/icons/x';
import type { ReactNode } from 'react';
import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

const bannerVariants = cva('flex-row', {
    variants: {
        variant: {
            offline: 'bg-ink items-center gap-2 px-3.5 py-2.5',
            error: 'bg-loss-bg items-start gap-2.5 rounded-lg p-3.5',
            notice: 'bg-gold-bg items-start gap-2.5 rounded-xl px-4 py-3.5',
        },
    },
    defaultVariants: { variant: 'notice' },
});

const bannerTextVariants = cva('leading-normal', {
    variants: {
        variant: {
            offline: 'text-caption text-on-dark font-medium',
            error: 'text-body-sm text-loss font-medium',
            notice: 'text-body-sm text-foreground',
        },
    },
    defaultVariants: { variant: 'notice' },
});

type BannerProps = VariantProps<typeof bannerVariants> & {
    message: string;
    title?: string;
    action?: ReactNode;
    className?: string;
};

function TitledErrorBanner({
    title,
    message,
    action,
    className,
}: Omit<BannerProps, 'variant'> & { title: string }) {
    return (
        <View role="alert" className={cn('bg-loss-bg gap-2 rounded-xl p-4', className)}>
            <View className="flex-row items-center gap-2">
                <Icon as={X} className="text-loss size-4.5" strokeWidth={2.4} />
                <Text className="text-body-lg text-loss flex-1 font-bold">{title}</Text>
            </View>
            <Text className="text-body-sm text-foreground leading-normal">{message}</Text>
            {action ? <View className="self-start">{action}</View> : null}
        </View>
    );
}

function Banner({ variant, message, title, action, className }: BannerProps) {
    const kind = variant ?? 'notice';
    const actionBeside = kind === 'error' && action !== undefined;

    if (kind === 'error' && title) {
        return (
            <TitledErrorBanner
                title={title}
                message={message}
                action={action}
                className={className}
            />
        );
    }

    return (
        <View
            role={kind === 'error' ? 'alert' : 'status'}
            className={cn(
                bannerVariants({ variant: kind }),
                actionBeside && 'items-center',
                className,
            )}
        >
            {kind === 'offline' ? <Icon as={WifiOff} className="text-on-dark size-4" /> : null}
            {kind === 'error' ? (
                <Icon
                    as={CircleAlert}
                    className={cn('text-loss size-4.5', !actionBeside && 'mt-px')}
                    strokeWidth={2}
                />
            ) : null}
            <View className="flex-1 gap-0.5">
                {title ? (
                    <Text className={cn(bannerTextVariants({ variant: kind }), 'font-bold')}>
                        {title}
                    </Text>
                ) : null}
                <Text className={bannerTextVariants({ variant: kind })}>{message}</Text>
                {action && !actionBeside ? (
                    <View className="mt-2.5 self-start">{action}</View>
                ) : null}
            </View>
            {actionBeside ? action : null}
        </View>
    );
}

export type { BannerProps };
export { Banner };
