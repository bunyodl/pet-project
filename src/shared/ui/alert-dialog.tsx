import * as AlertDialogPrimitive from '@rn-primitives/alert-dialog';
import type * as React from 'react';

import { cn } from '@/shared/lib/class-names/cn';
import { AlertDialogLookContext, type AlertDialogVariant } from '@/shared/ui/alert-dialog-look';
import {
    dialogContentClassName,
    dialogContentEntering,
    FullWindowOverlay,
    OverlayBackdrop,
} from '@/shared/ui/dialog';
import { type FocusTarget, OverlayPanel } from '@/shared/ui/overlay-layer';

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

function AlertDialogOverlay({ className, children, ...props }: AlertDialogOverlayProps) {
    return (
        <FullWindowOverlay>
            <AlertDialogPrimitive.Overlay asChild {...props}>
                <OverlayBackdrop className={className}>{children}</OverlayBackdrop>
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
    dismissable?: boolean;
    returnFocusRef?: FocusTarget;
};

const DESIGNED_CARD = 'max-w-[calc(100vw-3rem)] gap-3.5 p-6';

function AlertDialogContent({
    className,
    portalHost,
    variant = 'default',
    destructive = false,
    dismissable,
    returnFocusRef,
    children,
    ...props
}: AlertDialogContentProps) {
    const { onOpenChange } = AlertDialogPrimitive.useRootContext();
    const designed = variant === 'designed';
    const closeOnScrimPress = dismissable ?? (designed && !destructive);

    return (
        <AlertDialogPortal hostName={portalHost}>
            <AlertDialogLookContext.Provider value={{ variant, destructive }}>
                <AlertDialogOverlay
                    onPress={closeOnScrimPress ? () => onOpenChange(false) : undefined}
                >
                    <AlertDialogPrimitive.Content asChild {...props}>
                        {designed ? (
                            <OverlayPanel
                                as="Pressable"
                                accessible={false}
                                entering={dialogContentEntering}
                                returnFocusRef={returnFocusRef}
                                className={cn(dialogContentClassName, DESIGNED_CARD, className)}
                            >
                                {children}
                            </OverlayPanel>
                        ) : (
                            <OverlayPanel
                                entering={dialogContentEntering}
                                returnFocusRef={returnFocusRef}
                                className={cn(dialogContentClassName, className)}
                            >
                                {children}
                            </OverlayPanel>
                        )}
                    </AlertDialogPrimitive.Content>
                </AlertDialogOverlay>
            </AlertDialogLookContext.Provider>
        </AlertDialogPortal>
    );
}

export {
    AlertDialog,
    AlertDialogContent,
    AlertDialogOverlay,
    AlertDialogPortal,
    AlertDialogTrigger,
};
