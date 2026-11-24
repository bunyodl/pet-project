import * as AlertDialogPrimitive from '@rn-primitives/alert-dialog';
import * as React from 'react';
import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Button, type ButtonProps } from '@/shared/ui/button';
import {
    DialogDescription,
    DialogFooter,
    DialogHeader,
    dialogContentClassName,
    dialogContentEntering,
    FullWindowOverlay,
    OverlayBackdrop,
} from '@/shared/ui/dialog';
import { Icon, type IconProps } from '@/shared/ui/icon';
import { NativeOnlyAnimatedView } from '@/shared/ui/native-only-animated-view';
import { Text, type TextProps } from '@/shared/ui/text';

const AlertDialog = AlertDialogPrimitive.Root;
const AlertDialogTrigger = AlertDialogPrimitive.Trigger;
const AlertDialogPortal = AlertDialogPrimitive.Portal;

type AlertDialogVariant = 'default' | 'designed';
type AlertDialogLook = { variant: AlertDialogVariant; destructive: boolean };

const AlertDialogLookContext = React.createContext<AlertDialogLook>({
    variant: 'default',
    destructive: false,
});

function useDesigned() {
    return React.useContext(AlertDialogLookContext).variant === 'designed';
}

type AlertDialogOverlayProps = Omit<
    React.ComponentProps<typeof AlertDialogPrimitive.Overlay>,
    'asChild'
> & {
    className?: string;
    children?: React.ReactNode;
    onPress?: () => void;
};

function AlertDialogOverlay({
    className,
    children,
    ...props
}: AlertDialogOverlayProps) {
    return (
        <FullWindowOverlay>
            <AlertDialogPrimitive.Overlay asChild {...props}>
                <OverlayBackdrop className={className}>
                    {children}
                </OverlayBackdrop>
            </AlertDialogPrimitive.Overlay>
        </FullWindowOverlay>
    );
}

type AlertDialogContentProps = Omit<
    React.ComponentProps<typeof AlertDialogPrimitive.Content>,
    'asChild'
> & {
    className?: string;
    portalHost?: string;
    variant?: AlertDialogVariant;
    destructive?: boolean;
};

const DESIGNED_CARD = 'max-w-[calc(100vw-3rem)] gap-3.5 p-6';

function AlertDialogContent({
    className,
    portalHost,
    variant = 'default',
    destructive = false,
    children,
    ...props
}: AlertDialogContentProps) {
    const { onOpenChange } = AlertDialogPrimitive.useRootContext();
    const designed = variant === 'designed';
    const closeOnScrimPress = designed && !destructive;

    return (
        <AlertDialogLookContext.Provider value={{ variant, destructive }}>
            <AlertDialogPortal hostName={portalHost}>
                <AlertDialogOverlay
                    onPress={
                        closeOnScrimPress
                            ? () => onOpenChange(false)
                            : undefined
                    }
                >
                    <AlertDialogPrimitive.Content asChild {...props}>
                        {designed ? (
                            <NativeOnlyAnimatedView
                                as="Pressable"
                                accessible={false}
                                entering={dialogContentEntering}
                                className={cn(
                                    dialogContentClassName,
                                    DESIGNED_CARD,
                                    className,
                                )}
                            >
                                {children}
                            </NativeOnlyAnimatedView>
                        ) : (
                            <NativeOnlyAnimatedView
                                entering={dialogContentEntering}
                                className={cn(
                                    dialogContentClassName,
                                    className,
                                )}
                            >
                                {children}
                            </NativeOnlyAnimatedView>
                        )}
                    </AlertDialogPrimitive.Content>
                </AlertDialogOverlay>
            </AlertDialogPortal>
        </AlertDialogLookContext.Provider>
    );
}

type SectionProps = React.ComponentProps<typeof View> & { className?: string };

function AlertDialogHeader({ className, ...props }: SectionProps) {
    if (!useDesigned())
        return <DialogHeader className={className} {...props} />;
    return <View className={cn('items-start gap-3.5', className)} {...props} />;
}

function AlertDialogFooter({ className, ...props }: SectionProps) {
    if (!useDesigned())
        return <DialogFooter className={className} {...props} />;
    return (
        <View className={cn('mt-1.5 flex-col gap-2', className)} {...props} />
    );
}

function AlertDialogIcon({
    className,
    ...props
}: Omit<IconProps, 'className'> & { className?: string }) {
    const { destructive } = React.useContext(AlertDialogLookContext);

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
                useDesigned() && 'text-body leading-[1.55]',
                className,
            )}
            {...props}
        />
    );
}

function AlertDialogTitle({ className, ...props }: TextProps) {
    const designed = useDesigned();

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

type AlertDialogActionProps = ButtonProps & { closeOnPress?: boolean };

function AlertDialogAction({
    className,
    closeOnPress = true,
    ...props
}: AlertDialogActionProps) {
    const { variant, destructive } = React.useContext(AlertDialogLookContext);
    const designed = variant === 'designed';
    const button = (
        <Button
            variant={designed && !destructive ? 'ink' : 'danger'}
            size={designed ? 'default' : 'xl'}
            className={cn(designed ? 'w-full' : 'flex-1', className)}
            {...props}
        />
    );

    return closeOnPress ? (
        <AlertDialogPrimitive.Action asChild>
            {button}
        </AlertDialogPrimitive.Action>
    ) : (
        button
    );
}

function AlertDialogCancel({ className, ...props }: ButtonProps) {
    const designed = useDesigned();

    return (
        <AlertDialogPrimitive.Cancel asChild>
            <Button
                variant="outline"
                size="xl"
                shape={designed ? 'default' : undefined}
                className={cn(
                    designed ? 'w-full rounded-lg' : 'flex-1',
                    className,
                )}
                textClassName={designed ? 'text-body font-medium' : undefined}
                {...props}
            />
        </AlertDialogPrimitive.Cancel>
    );
}

export {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogIcon,
    AlertDialogOverlay,
    AlertDialogPortal,
    AlertDialogTitle,
    AlertDialogTrigger,
};
