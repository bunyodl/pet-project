import * as AlertDialogPrimitive from '@rn-primitives/alert-dialog';
import type * as React from 'react';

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
import { NativeOnlyAnimatedView } from '@/shared/ui/native-only-animated-view';
import { Text, type TextProps } from '@/shared/ui/text';
import { cn } from '@/shared/utils/cn';

// Based on React Native Reusables' Uniwind alert dialog; overlay, content,
// header and footer look like the dialog's. No close button, an overlay
// press does nothing; Android back closes it like Cancel (the primitive).

const AlertDialog = AlertDialogPrimitive.Root;
const AlertDialogTrigger = AlertDialogPrimitive.Trigger;
const AlertDialogPortal = AlertDialogPrimitive.Portal;
const AlertDialogHeader = DialogHeader;
const AlertDialogFooter = DialogFooter;
const AlertDialogDescription = DialogDescription;

type AlertDialogOverlayProps = Omit<
    React.ComponentProps<typeof AlertDialogPrimitive.Overlay>,
    'asChild'
> & { className?: string; children?: React.ReactNode };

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
> & { className?: string; portalHost?: string };

function AlertDialogContent({
    className,
    portalHost,
    children,
    ...props
}: AlertDialogContentProps) {
    return (
        <AlertDialogPortal hostName={portalHost}>
            <AlertDialogOverlay>
                <AlertDialogPrimitive.Content asChild {...props}>
                    <NativeOnlyAnimatedView
                        entering={dialogContentEntering}
                        className={cn(dialogContentClassName, className)}
                    >
                        {children}
                    </NativeOnlyAnimatedView>
                </AlertDialogPrimitive.Content>
            </AlertDialogOverlay>
        </AlertDialogPortal>
    );
}

function AlertDialogTitle({ className, ...props }: TextProps) {
    return (
        <AlertDialogPrimitive.Title asChild>
            <Text
                role="heading"
                className={cn('text-lg font-semibold', className)}
                {...props}
            />
        </AlertDialogPrimitive.Title>
    );
}

function AlertDialogAction(props: ButtonProps) {
    return (
        <AlertDialogPrimitive.Action asChild>
            <Button variant="secondary" {...props} />
        </AlertDialogPrimitive.Action>
    );
}

function AlertDialogCancel(props: ButtonProps) {
    return (
        <AlertDialogPrimitive.Cancel asChild>
            <Button variant="outline" {...props} />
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
    AlertDialogOverlay,
    AlertDialogPortal,
    AlertDialogTitle,
    AlertDialogTrigger,
};
