import * as AlertDialogPrimitive from '@rn-primitives/alert-dialog';
import type * as React from 'react';
import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { useAlertDialogLook } from '@/shared/ui/alert-dialog-look';
import {
    DialogDescription,
    DialogFooter,
    DialogHeader,
} from '@/shared/ui/dialog';
import { Icon, type IconProps } from '@/shared/ui/icon';
import { Text, type TextProps } from '@/shared/ui/text';

type SectionProps = React.ComponentProps<typeof View> & { className?: string };

function AlertDialogHeader({ className, ...props }: SectionProps) {
    const { variant } = useAlertDialogLook();
    if (variant === 'default') {
        return <DialogHeader className={className} {...props} />;
    }
    return <View className={cn('items-start gap-3.5', className)} {...props} />;
}

function AlertDialogFooter({ className, ...props }: SectionProps) {
    const { variant } = useAlertDialogLook();
    if (variant === 'default') {
        return <DialogFooter className={className} {...props} />;
    }
    return (
        <View className={cn('mt-1.5 flex-col gap-2', className)} {...props} />
    );
}

function AlertDialogIcon({
    className,
    ...props
}: Omit<IconProps, 'className'> & { className?: string }) {
    const { destructive } = useAlertDialogLook();

    return (
        <View
            className={cn(
                'size-12 items-center justify-center rounded-full',
                destructive ? 'bg-loss-bg' : 'bg-surface',
            )}
        >
            <Icon
                className={cn(
                    'size-6',
                    destructive ? 'text-loss' : 'text-ink',
                    className,
                )}
                {...props}
            />
        </View>
    );
}

function AlertDialogDescription({ className, ...props }: TextProps) {
    return (
        <DialogDescription
            className={cn(
                useAlertDialogLook().variant === 'designed' &&
                    'text-body leading-[1.55]',
                className,
            )}
            {...props}
        />
    );
}

function AlertDialogTitle({ className, ...props }: TextProps) {
    const designed = useAlertDialogLook().variant === 'designed';

    return (
        <AlertDialogPrimitive.Title asChild>
            <Text
                role="heading"
                className={cn(
                    designed
                        ? 'text-section font-semibold'
                        : 'text-card-title font-bold',
                    className,
                )}
                {...props}
            />
        </AlertDialogPrimitive.Title>
    );
}

export {
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogIcon,
    AlertDialogTitle,
};
