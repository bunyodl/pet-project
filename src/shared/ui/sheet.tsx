import * as DialogPrimitive from '@rn-primitives/dialog';
import { X } from 'lucide-react-native';
import type * as React from 'react';
import { Pressable, View } from 'react-native';
import {
    Easing,
    FadeIn,
    FadeOut,
    ReduceMotion,
    SlideInLeft,
    SlideOutLeft,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { cn } from '@/shared/lib/class-names/cn';
import { FullWindowOverlay, OverlayBackdrop } from '@/shared/ui/dialog';
import { Icon } from '@/shared/ui/icon';
import { NativeOnlyAnimatedView } from '@/shared/ui/native-only-animated-view';
import { Text } from '@/shared/ui/text';

// Web sheet on the dialog primitive, left side only (the header menu is its
// one use). Web `ease-in-out`, in 500 ms, out 300 ms; the overlay fades along.
const easing = Easing.bezier(0.4, 0, 0.2, 1);
const motion = {
    panelIn: SlideInLeft.duration(500)
        .easing(easing)
        .reduceMotion(ReduceMotion.System),
    panelOut: SlideOutLeft.duration(300)
        .easing(easing)
        .reduceMotion(ReduceMotion.System),
    overlayIn: FadeIn.duration(500)
        .easing(easing)
        .reduceMotion(ReduceMotion.System),
    overlayOut: FadeOut.duration(300)
        .easing(easing)
        .reduceMotion(ReduceMotion.System),
};

const Sheet = DialogPrimitive.Root;
const SheetTrigger = DialogPrimitive.Trigger;
const SheetClose = DialogPrimitive.Close;

type SheetContentProps = Omit<
    React.ComponentProps<typeof DialogPrimitive.Content>,
    'asChild'
> & {
    side?: 'left';
    className?: string;
    innerClassName?: string;
    portalHost?: string;
};

function SheetContent({
    side: _side = 'left',
    className,
    innerClassName,
    portalHost,
    children,
    ...props
}: SheetContentProps) {
    const insets = useSafeAreaInsets();

    return (
        <DialogPrimitive.Portal hostName={portalHost}>
            <FullWindowOverlay>
                <DialogPrimitive.Overlay asChild>
                    <OverlayBackdrop
                        entering={motion.overlayIn}
                        exiting={motion.overlayOut}
                    />
                </DialogPrimitive.Overlay>
                <DialogPrimitive.Content asChild {...props}>
                    <NativeOnlyAnimatedView
                        entering={motion.panelIn}
                        exiting={motion.panelOut}
                        className={cn(
                            'border-border bg-background absolute top-0 bottom-0 left-0 z-50 h-full w-3/4 border-r shadow-lg',
                            className,
                        )}
                    >
                        <View
                            className={cn(
                                'flex-1 flex-col gap-4',
                                innerClassName,
                            )}
                            style={{
                                paddingTop: insets.top,
                                paddingBottom: insets.bottom,
                                paddingLeft: insets.left,
                            }}
                        >
                            {children}
                        </View>
                        <DialogPrimitive.Close asChild>
                            <Pressable
                                aria-label="Close"
                                hitSlop={12}
                                className="absolute right-4 opacity-70 active:opacity-100"
                                style={{ top: insets.top + 16 }}
                            >
                                <Icon as={X} className="size-4 shrink-0" />
                            </Pressable>
                        </DialogPrimitive.Close>
                    </NativeOnlyAnimatedView>
                </DialogPrimitive.Content>
            </FullWindowOverlay>
        </DialogPrimitive.Portal>
    );
}

type SheetSectionProps = React.ComponentProps<typeof View> & {
    className?: string;
};

function SheetHeader({ className, ...props }: SheetSectionProps) {
    return (
        <View className={cn('flex-col gap-1.5 p-4', className)} {...props} />
    );
}

function SheetFooter({ className, ...props }: SheetSectionProps) {
    return (
        <View
            className={cn('mt-auto flex-col gap-2 p-4', className)}
            {...props}
        />
    );
}

// Web passes the logo with `asChild`; here any non-string child renders as is.
function SheetTitle({
    className,
    children,
}: {
    className?: string;
    children?: React.ReactNode;
}) {
    if (typeof children === 'string') {
        return (
            <Text
                role="heading"
                className={cn('text-foreground font-semibold', className)}
            >
                {children}
            </Text>
        );
    }
    return (
        <View role="heading" className={className}>
            {children}
        </View>
    );
}

export {
    Sheet,
    SheetClose,
    SheetContent,
    SheetFooter,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
};
