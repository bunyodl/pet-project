import * as DialogPrimitive from '@rn-primitives/dialog';
import type * as React from 'react';
import { StyleSheet, View } from 'react-native';
import {
    GestureDetector,
    GestureHandlerRootView,
    usePanGesture,
} from 'react-native-gesture-handler';
import { KeyboardStickyView } from 'react-native-keyboard-controller';
import Animated, {
    FadeIn,
    FadeOut,
    ReduceMotion,
    SlideInDown,
    SlideOutDown,
    useAnimatedStyle,
    useSharedValue,
    withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { scheduleOnRN } from 'react-native-worklets';

import { easing, motion } from '@/shared/config/motion';
import { cn } from '@/shared/lib/class-names/cn';
import { BottomSheetHeader } from '@/shared/ui/bottom-sheet-header';
import { FullWindowOverlay, OverlayBackdrop } from '@/shared/ui/dialog';
import { type FocusTarget, OverlayPanel } from '@/shared/ui/overlay-layer';

const BOTTOM_PADDING = 28;
const CLOSE_DISTANCE = 100;
const CLOSE_VELOCITY = 800;

const scrimIn = FadeIn.duration(motion.fast).reduceMotion(ReduceMotion.System);
const scrimOut = FadeOut.duration(motion.fast).reduceMotion(ReduceMotion.System);
const panelIn = SlideInDown.duration(motion.fast)
    .easing(easing.rise)
    .reduceMotion(ReduceMotion.System);
const panelOut = SlideOutDown.duration(motion.fast)
    .easing(easing.rise)
    .reduceMotion(ReduceMotion.System);

interface BottomSheetProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    title?: string;
    subtitle?: string;
    cta?: React.ReactNode;
    showClose?: boolean;
    children?: React.ReactNode;
    className?: string;
    returnFocusRef?: FocusTarget;
}

function SheetPanel({
    onOpenChange,
    title,
    subtitle,
    cta,
    showClose,
    children,
    className,
}: Omit<BottomSheetProps, 'open' | 'returnFocusRef'>) {
    const insets = useSafeAreaInsets();
    const dragY = useSharedValue(0);
    const close = () => onOpenChange(false);

    const pan = usePanGesture({
        activeOffsetY: 8,
        onUpdate: event => {
            dragY.value = Math.max(0, event.translationY);
        },
        onDeactivate: event => {
            if (event.translationY > CLOSE_DISTANCE || event.velocityY > CLOSE_VELOCITY) {
                scheduleOnRN(close);
            } else {
                dragY.value = withTiming(0, {
                    duration: motion.fast,
                    reduceMotion: ReduceMotion.System,
                });
            }
        },
    });
    const dragStyle = useAnimatedStyle(() => ({
        transform: [{ translateY: dragY.value }],
    }));

    return (
        <KeyboardStickyView>
            <GestureDetector gesture={pan}>
                <Animated.View
                    style={[
                        dragStyle,
                        {
                            paddingBottom: Math.max(insets.bottom, BOTTOM_PADDING),
                        },
                    ]}
                    className={cn(
                        'bg-background shadow-sheet gap-3.5 rounded-t-2xl px-5 pt-2.5',
                        className,
                    )}
                >
                    <View className="bg-control-off rounded-pill h-[5px] w-9 self-center" />
                    <BottomSheetHeader title={title} subtitle={subtitle} showClose={showClose} />
                    {children}
                    {cta}
                </Animated.View>
            </GestureDetector>
        </KeyboardStickyView>
    );
}

function BottomSheet({ open, onOpenChange, returnFocusRef, ...panel }: BottomSheetProps) {
    return (
        <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
            <DialogPrimitive.Portal>
                <FullWindowOverlay>
                    <GestureHandlerRootView style={StyleSheet.absoluteFill}>
                        <DialogPrimitive.Overlay asChild>
                            <OverlayBackdrop entering={scrimIn} exiting={scrimOut} />
                        </DialogPrimitive.Overlay>
                        <DialogPrimitive.Content asChild>
                            <OverlayPanel
                                entering={panelIn}
                                exiting={panelOut}
                                returnFocusRef={returnFocusRef}
                                className="absolute inset-x-0 bottom-0 z-50"
                            >
                                <SheetPanel onOpenChange={onOpenChange} {...panel} />
                            </OverlayPanel>
                        </DialogPrimitive.Content>
                    </GestureHandlerRootView>
                </FullWindowOverlay>
            </DialogPrimitive.Portal>
        </DialogPrimitive.Root>
    );
}

export type { BottomSheetProps };
export { BottomSheet };
