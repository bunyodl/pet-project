import { Portal, PortalHost } from '@rn-primitives/portal';
import { useFocusEffect } from 'expo-router';
import * as React from 'react';
import { View } from 'react-native';
import {
    type AnimatedRef,
    measure,
    useAnimatedRef,
    useFrameCallback,
    useSharedValue,
    withTiming,
} from 'react-native-reanimated';

import { SCROLLED_AFTER, SWITCH_MS } from '@/shared/config/kit/pinned-back';
import { cn } from '@/shared/lib/class-names/cn';
import { PinnedCopy } from '@/shared/ui/pinned-copy';

type HostView = React.ComponentRef<typeof View>;

interface PinnedLayerValue {
    hostName: string;
    root: AnimatedRef<HostView>;
}

interface PinnedFrame {
    left: number;
    top: number;
}

interface PinnedBackProps {
    children: React.ReactNode;
    scrolled?: React.ReactNode;
}

const ZERO_SIZE_AT_TOP_LEFT_READS_FIRST = 'absolute top-0 left-0';

const PinnedLayerContext = React.createContext<PinnedLayerValue | null>(null);

function PinnedLayer({ children, className }: { children: React.ReactNode; className?: string }) {
    const hostName = React.useId();
    const root = useAnimatedRef<HostView>();

    return (
        <PinnedLayerContext.Provider value={{ hostName, root }}>
            <View ref={root} collapsable={false} className={cn('flex-1', className)}>
                {children}
                <View
                    collapsable={false}
                    pointerEvents="box-none"
                    className={ZERO_SIZE_AT_TOP_LEFT_READS_FIRST}
                >
                    <PortalHost name={hostName} />
                </View>
            </View>
        </PinnedLayerContext.Provider>
    );
}

function useScrolledProgress(
    slot: AnimatedRef<HostView>,
    root: AnimatedRef<HostView> | undefined,
    active: boolean,
) {
    const restingTop = useSharedValue<number | null>(null);
    const isScrolled = useSharedValue(false);
    const progress = useSharedValue(0);
    const enabled = active && root !== undefined;

    const frameCallback = useFrameCallback(() => {
        const top = restingTop.get();
        if (root === undefined || top === null) {
            return;
        }
        const slotBox = measure(slot);
        const rootBox = measure(root);
        if (slotBox === null || rootBox === null) {
            return;
        }
        const next = top - (slotBox.pageY - rootBox.pageY) > SCROLLED_AFTER;
        if (next !== isScrolled.get()) {
            isScrolled.set(next);
            progress.set(withTiming(next ? 1 : 0, { duration: SWITCH_MS }));
        }
    }, false);

    useFocusEffect(() => {
        if (!enabled) {
            return;
        }
        frameCallback.setActive(true);
        return () => frameCallback.setActive(false);
    });

    return { restingTop, progress };
}

function PinnedBack({ children, scrolled }: PinnedBackProps) {
    const layer = React.useContext(PinnedLayerContext);
    const name = React.useId();
    const slot = useAnimatedRef<HostView>();
    const [restingFrame, setRestingFrame] = React.useState<PinnedFrame | null>(null);
    const pinned = layer !== null && restingFrame !== null;
    const root = layer?.root;
    const { restingTop, progress } = useScrolledProgress(slot, root, scrolled !== undefined);

    const measureRestingFrame = () => {
        const rootView = root?.current;
        if (restingFrame !== null || !rootView) {
            return;
        }
        slot.current?.measureLayout(rootView, (left, top) => {
            restingTop.set(top);
            setRestingFrame({ left, top });
        });
    };

    return (
        <>
            <View
                ref={slot}
                collapsable={false}
                onLayout={measureRestingFrame}
                aria-hidden={pinned}
                pointerEvents={pinned ? 'none' : 'auto'}
                className={pinned ? 'opacity-0' : undefined}
            >
                {children}
            </View>
            {pinned ? (
                <Portal name={name} hostName={layer.hostName}>
                    <PinnedCopy
                        key={name}
                        frame={restingFrame}
                        progress={progress}
                        scrolled={scrolled}
                    >
                        {children}
                    </PinnedCopy>
                </Portal>
            ) : null}
        </>
    );
}

export type { PinnedBackProps };
export { PinnedBack, PinnedLayer };
