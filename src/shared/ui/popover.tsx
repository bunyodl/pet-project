import { type LayoutPosition, useComposedRefs } from '@rn-primitives/hooks';
import * as PopoverPrimitive from '@rn-primitives/popover';
import * as React from 'react';
import {
    type LayoutRectangle,
    Platform,
    ScrollView,
    StyleSheet,
    useWindowDimensions,
    View,
} from 'react-native';
import { useKeyboardState } from 'react-native-keyboard-controller';
import { FadeIn, FadeOut, ReduceMotion } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { cn } from '@/shared/lib/class-names/cn';
import { FullWindowOverlay } from '@/shared/ui/dialog';
import { NativeOnlyAnimatedView } from '@/shared/ui/native-only-animated-view';
import { TextClassContext } from '@/shared/ui/text';

// Based on React Native Reusables' Uniwind popover. No PopoverAnchor: the
// installed primitive (1.5.2) has no anchor part on native or web.

type Side = 'top' | 'bottom';

// Native only (web: Radix places the content, CSS variables size it). Keeps
// the content between the safe area and the keyboard: its max height is the
// room on its side, and it flips to the other side like Radix when cut short
// there and the other side has more room.
function useFloatingFit(
    triggerPosition: LayoutPosition | null | undefined,
    contentLayout: LayoutRectangle | null | undefined,
    side: Side | undefined,
    sideOffset: number,
) {
    const window = useWindowDimensions();
    const safeArea = useSafeAreaInsets();
    const keyboard = useKeyboardState(state =>
        state.isVisible ? state.height : 0,
    );
    const insets = {
        top: safeArea.top,
        bottom: safeArea.bottom + keyboard,
        left: safeArea.left,
        right: safeArea.right,
    };
    const preferred = side ?? 'bottom';
    if (!triggerPosition) {
        return { side: preferred, insets, maxHeight: undefined };
    }
    const room = {
        bottom:
            window.height -
            insets.bottom -
            triggerPosition.pageY -
            triggerPosition.height -
            sideOffset,
        top: triggerPosition.pageY - sideOffset - insets.top,
    };
    const other = preferred === 'bottom' ? 'top' : 'bottom';
    const cutShort =
        contentLayout != null && contentLayout.height >= room[preferred] - 1;
    const chosen =
        cutShort && room[other] > room[preferred] ? other : preferred;
    return { side: chosen, insets, maxHeight: Math.max(0, room[chosen]) };
}

type TriggerRef = PopoverPrimitive.TriggerRef;
const TriggerRefContext =
    React.createContext<React.RefObject<TriggerRef | null> | null>(null);

// The primitive's root holds `open` itself; only its trigger can open or
// close it, so a controlled `open` is passed on through the trigger's ref.
function SyncOpen({ open }: { open: boolean }) {
    const triggerRef = React.useContext(TriggerRefContext);
    const { open: current } = PopoverPrimitive.useRootContext();
    React.useEffect(() => {
        if (open === current) return;
        if (open) {
            triggerRef?.current?.open();
        } else {
            triggerRef?.current?.close();
        }
    }, [open, current, triggerRef]);
    return null;
}

type PopoverProps = {
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    children?: React.ReactNode;
};

function Popover({ open, onOpenChange, children }: PopoverProps) {
    const triggerRef = React.useRef<TriggerRef>(null);

    return (
        <PopoverPrimitive.Root onOpenChange={onOpenChange}>
            <TriggerRefContext.Provider value={triggerRef}>
                {open === undefined ? null : <SyncOpen open={open} />}
                {children}
            </TriggerRefContext.Provider>
        </PopoverPrimitive.Root>
    );
}

function PopoverTrigger({
    ref,
    ...props
}: React.ComponentProps<typeof PopoverPrimitive.Trigger>) {
    const triggerRef = React.useContext(TriggerRefContext);
    const composedRef = useComposedRefs(ref, triggerRef ?? undefined);
    return <PopoverPrimitive.Trigger ref={composedRef} {...props} />;
}

type PopoverContentProps = Omit<
    React.ComponentProps<typeof PopoverPrimitive.Content>,
    'asChild'
> & {
    className?: string;
    withTriggerWidth?: boolean;
    portalHost?: string;
};

function PopoverContent({
    className,
    align = 'center',
    side,
    sideOffset = 4,
    withTriggerWidth = true,
    portalHost,
    children,
    ...props
}: PopoverContentProps) {
    const { triggerPosition, contentLayout } =
        PopoverPrimitive.useRootContext() as Partial<
            ReturnType<typeof PopoverPrimitive.useRootContext>
        >;
    const fit = useFloatingFit(
        triggerPosition,
        contentLayout,
        side,
        sideOffset,
    );

    return (
        <PopoverPrimitive.Portal hostName={portalHost}>
            <FullWindowOverlay>
                <PopoverPrimitive.Overlay asChild>
                    <NativeOnlyAnimatedView
                        as="Pressable"
                        entering={FadeIn.duration(200).reduceMotion(
                            ReduceMotion.System,
                        )}
                        exiting={FadeOut.reduceMotion(ReduceMotion.System)}
                        style={Platform.select({
                            native: StyleSheet.absoluteFill,
                        })}
                    >
                        <TextClassContext.Provider value="text-popover-foreground">
                            <PopoverPrimitive.Content
                                asChild
                                align={align}
                                side={fit.side}
                                sideOffset={sideOffset}
                                insets={fit.insets}
                                style={{
                                    maxHeight: fit.maxHeight,
                                    width: withTriggerWidth
                                        ? triggerPosition?.width
                                        : undefined,
                                }}
                                {...props}
                            >
                                <View
                                    className={cn(
                                        'border-border bg-popover rounded-md border p-4 shadow-md',
                                        Platform.select({
                                            web: cn(
                                                'max-h-(--radix-popover-content-available-height)',
                                                withTriggerWidth &&
                                                    'w-(--radix-popover-trigger-width)',
                                            ),
                                        }),
                                        className,
                                    )}
                                >
                                    <ScrollView keyboardShouldPersistTaps="handled">
                                        {children}
                                    </ScrollView>
                                </View>
                            </PopoverPrimitive.Content>
                        </TextClassContext.Provider>
                    </NativeOnlyAnimatedView>
                </PopoverPrimitive.Overlay>
            </FullWindowOverlay>
        </PopoverPrimitive.Portal>
    );
}

export { Popover, PopoverContent, PopoverTrigger, useFloatingFit };
