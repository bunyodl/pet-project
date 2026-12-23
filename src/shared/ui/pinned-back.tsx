import { Portal, PortalHost } from '@rn-primitives/portal';
import * as React from 'react';
import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';

type HostView = React.ComponentRef<typeof View>;

interface PinnedLayerValue {
    hostName: string;
    root: React.RefObject<HostView | null>;
}

interface PinnedFrame {
    left: number;
    top: number;
}

const PinnedLayerContext = React.createContext<PinnedLayerValue | null>(null);

function PinnedLayer({ children, className }: { children: React.ReactNode; className?: string }) {
    const hostName = React.useId();
    const root = React.useRef<HostView>(null);

    return (
        <PinnedLayerContext.Provider value={{ hostName, root }}>
            <View ref={root} collapsable={false} className={cn('flex-1', className)}>
                {children}
                <View pointerEvents="box-none" className="absolute inset-0">
                    <PortalHost name={hostName} />
                </View>
            </View>
        </PinnedLayerContext.Provider>
    );
}

function PinnedBack({ children }: { children: React.ReactNode }) {
    const layer = React.useContext(PinnedLayerContext);
    const name = React.useId();
    const slot = React.useRef<HostView>(null);
    const [restingFrame, setRestingFrame] = React.useState<PinnedFrame | null>(null);
    const pinned = layer !== null && restingFrame !== null;

    const measureRestingFrame = () => {
        const root = layer?.root.current;
        if (restingFrame !== null || !root) {
            return;
        }
        slot.current?.measureLayout(root, (left, top) => setRestingFrame({ left, top }));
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
                    <View key={name} className="absolute" style={restingFrame}>
                        {children}
                    </View>
                </Portal>
            ) : null}
        </>
    );
}

export { PinnedBack, PinnedLayer };
