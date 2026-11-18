import * as DialogPrimitive from '@rn-primitives/dialog';
import { X } from 'lucide-react-native';
import * as React from 'react';
import { BackHandler, Platform, Pressable, View } from 'react-native';
import type Animated from 'react-native-reanimated';
import {
    FadeIn,
    FadeOut,
    Keyframe,
    ReduceMotion,
} from 'react-native-reanimated';
import { FullWindowOverlay as RNFullWindowOverlay } from 'react-native-screens';

import { Icon } from '@/shared/ui/icon';
import { NativeOnlyAnimatedView } from '@/shared/ui/native-only-animated-view';
import { Text, TextClassContext, type TextProps } from '@/shared/ui/text';
import { cn } from '@/shared/utils/cn';

// Based on React Native Reusables' Uniwind dialog. Parts the kit styles render
// the primitive with `asChild` around the kit's own element: classes on the
// primitive's own elements are lost in the web preview. Alert dialog and sheet
// share the overlay pieces exported at the bottom.

const Dialog = DialogPrimitive.Root;
const DialogTrigger = DialogPrimitive.Trigger;
const DialogPortal = DialogPrimitive.Portal;
const DialogClose = DialogPrimitive.Close;

// iOS: an own window, so overlays draw above native stack screens.
const FullWindowOverlay =
    Platform.OS === 'ios' ? RNFullWindowOverlay : React.Fragment;

// Web `fade-in-0 zoom-in-95 duration-200`.
const dialogContentEntering = new Keyframe({
    0: { opacity: 0, transform: [{ scale: 0.95 }] },
    100: { opacity: 1, transform: [{ scale: 1 }] },
})
    .duration(200)
    .reduceMotion(ReduceMotion.System);

// Width: screen minus 16 a side (web `max-w-[calc(100%-2rem)]`; native calc
// cannot mix % with px). A caller's `max-w-*` replaces it, as on web.
// Web only: Radix wraps the content in an unstyled div that flex centring
// cannot reach, so it is centred the way web shadcn does it.
const dialogContentClassName = cn(
    'border-border bg-background w-full max-w-[calc(100vw-2rem)] flex-col gap-4 rounded-lg border p-6 shadow-lg',
    Platform.select({
        web: 'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
    }),
);

type LayoutAnimation = React.ComponentProps<typeof Animated.View>['entering'];
type OverlayBackdropProps = {
    className?: string;
    children?: React.ReactNode;
    entering?: LayoutAnimation;
    exiting?: LayoutAnimation;
};

// The dimmed full-screen layer; a primitive's Overlay renders it `asChild`
// and hands it its press handler and ref.
function OverlayBackdrop({ className, ...props }: OverlayBackdropProps) {
    return (
        <NativeOnlyAnimatedView
            as="Pressable"
            entering={FadeIn.duration(200).reduceMotion(ReduceMotion.System)}
            exiting={FadeOut.duration(150).reduceMotion(ReduceMotion.System)}
            {...props}
            className={cn(
                'bg-foreground/50 absolute inset-0 z-50 items-center justify-center',
                className,
            )}
        />
    );
}

function preventDefault(event: Event) {
    event.preventDefault();
}

// The content closes on Android back; a listener added after it runs first
// and swallows the press.
function BlockBackButton() {
    React.useEffect(() => {
        const subscription = BackHandler.addEventListener(
            'hardwareBackPress',
            () => true,
        );
        return () => subscription.remove();
    }, []);
    return null;
}

type DialogOverlayProps = Omit<
    React.ComponentProps<typeof DialogPrimitive.Overlay>,
    'asChild' | 'closeOnPress'
> & {
    className?: string;
    children?: React.ReactNode;
    dismissable?: boolean;
};

function DialogOverlay({
    className,
    children,
    dismissable = true,
    ...props
}: DialogOverlayProps) {
    return (
        <FullWindowOverlay>
            <DialogPrimitive.Overlay
                asChild
                closeOnPress={dismissable}
                {...props}
            >
                <OverlayBackdrop className={className}>
                    {children}
                </OverlayBackdrop>
            </DialogPrimitive.Overlay>
        </FullWindowOverlay>
    );
}

function DialogCloseButton() {
    return (
        <DialogPrimitive.Close asChild>
            <Pressable
                aria-label="Close"
                hitSlop={12}
                className="absolute top-4 right-4 opacity-70 active:opacity-100"
            >
                <Icon as={X} className="size-4 shrink-0" />
            </Pressable>
        </DialogPrimitive.Close>
    );
}

type DialogContentProps = Omit<
    React.ComponentProps<typeof DialogPrimitive.Content>,
    'asChild'
> & {
    className?: string;
    overlayClassName?: string;
    showCloseButton?: boolean;
    // false: overlay press, Android back (and web Escape) leave it open.
    dismissable?: boolean;
    portalHost?: string;
};

function DialogContent({
    className,
    overlayClassName,
    showCloseButton = true,
    dismissable = true,
    portalHost,
    children,
    ...props
}: DialogContentProps) {
    const blockClose = dismissable
        ? undefined
        : {
              onInteractOutside: preventDefault,
              onEscapeKeyDown: preventDefault,
          };

    return (
        <DialogPortal hostName={portalHost}>
            <DialogOverlay
                className={overlayClassName}
                dismissable={dismissable}
            >
                <DialogPrimitive.Content asChild {...blockClose} {...props}>
                    <NativeOnlyAnimatedView
                        entering={dialogContentEntering}
                        className={cn(dialogContentClassName, className)}
                    >
                        {children}
                        {showCloseButton ? <DialogCloseButton /> : null}
                    </NativeOnlyAnimatedView>
                </DialogPrimitive.Content>
                {dismissable ? null : <BlockBackButton />}
            </DialogOverlay>
        </DialogPortal>
    );
}

type DialogSectionProps = React.ComponentProps<typeof View> & {
    className?: string;
};

function DialogHeader({ className, ...props }: DialogSectionProps) {
    return (
        <TextClassContext.Provider value="text-center">
            <View className={cn('flex-col gap-2', className)} {...props} />
        </TextClassContext.Provider>
    );
}

function DialogFooter({ className, ...props }: DialogSectionProps) {
    return (
        <View className={cn('flex-col-reverse gap-2', className)} {...props} />
    );
}

// Kit Text, not the primitive's Title / Description: on native those ignore
// `asChild`, and a Text wrapped around the kit Text drops its alignment.
function DialogTitle({ className, ...props }: TextProps) {
    return (
        <Text
            role="heading"
            className={cn(
                'text-foreground text-lg leading-none font-semibold',
                className,
            )}
            {...props}
        />
    );
}

function DialogDescription({ className, ...props }: TextProps) {
    return (
        <Text
            className={cn('text-muted-foreground text-sm', className)}
            {...props}
        />
    );
}

export {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogOverlay,
    DialogPortal,
    DialogTitle,
    DialogTrigger,
    dialogContentClassName,
    dialogContentEntering,
    FullWindowOverlay,
    OverlayBackdrop,
};
