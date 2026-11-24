import * as AlertDialogPrimitive from '@rn-primitives/alert-dialog';
import type * as React from 'react';

import { cn } from '@/shared/lib/class-names/cn';
import {
    AlertDialogLookContext,
    type AlertDialogVariant,
} from '@/shared/ui/alert-dialog-look';
import {
    dialogContentClassName,
    dialogContentEntering,
    FullWindowOverlay,
    OverlayBackdrop,
} from '@/shared/ui/dialog';
import { NativeOnlyAnimatedView } from '@/shared/ui/native-only-animated-view';

const AlertDialog = AlertDialogPrimitive.Root;
const AlertDialogTrigger = AlertDialogPrimitive.Trigger;
const AlertDialogPortal = AlertDialogPrimitive.Portal;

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

export {
    AlertDialog,
    AlertDialogContent,
    AlertDialogOverlay,
    AlertDialogPortal,
    AlertDialogTrigger,
};
