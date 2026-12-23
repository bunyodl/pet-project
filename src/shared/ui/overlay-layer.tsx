import * as React from 'react';
import { AccessibilityInfo, Platform, View } from 'react-native';

import { NativeOnlyAnimatedView } from '@/shared/ui/native-only-animated-view';

type HostView = React.ComponentRef<typeof View>;
type FocusTarget = React.RefObject<HostView | null>;

interface OverlayLayer {
    returnFocusRef?: FocusTarget;
}

let openLayers: readonly OverlayLayer[] = [];
let focusAfterClose: OverlayLayer | undefined;
const layerListeners = new Set<() => void>();

function getOpenLayers() {
    return openLayers;
}

function subscribeOpenLayers(listener: () => void) {
    layerListeners.add(listener);
    return () => {
        layerListeners.delete(listener);
    };
}

function setOpenLayers(next: readonly OverlayLayer[]) {
    openLayers = next;
    for (const listener of layerListeners) {
        listener();
    }
}

function openLayer(layer: OverlayLayer) {
    focusAfterClose = undefined;
    setOpenLayers([...openLayers, layer]);
}

function closeLayer(layer: OverlayLayer) {
    if (openLayers.at(-1) === layer) {
        focusAfterClose = layer;
    }
    setOpenLayers(openLayers.filter(open => open !== layer));
}

function returnFocusOnceClosed(layers: readonly OverlayLayer[]) {
    const closed = focusAfterClose;
    if (closed === undefined || layers.includes(closed)) {
        return;
    }
    focusAfterClose = undefined;
    const target = closed.returnFocusRef?.current;
    if (target && Platform.OS !== 'web') {
        AccessibilityInfo.sendAccessibilityEvent(target, 'focus');
    }
}

function hiddenFromScreenReader(hidden: boolean) {
    return {
        'aria-hidden': hidden,
        accessibilityElementsHidden: hidden,
        importantForAccessibility: hidden ? 'no-hide-descendants' : 'auto',
    } as const;
}

function useOpenLayers() {
    return React.useSyncExternalStore(subscribeOpenLayers, getOpenLayers, getOpenLayers);
}

function OverlayBackground({ children }: { children: React.ReactNode }) {
    const layers = useOpenLayers();
    const returnFocusAfterCommit = (node: HostView | null) => {
        if (node) {
            returnFocusOnceClosed(layers);
        }
    };

    return (
        <View
            ref={returnFocusAfterCommit}
            collapsable={false}
            className="flex-1"
            {...hiddenFromScreenReader(layers.length > 0)}
        >
            {children}
        </View>
    );
}

function LayerMarker({ layer }: { layer: OverlayLayer }) {
    const [registerWhileMounted] = React.useState(() => (node: HostView | null) => {
        if (!node) {
            return;
        }
        openLayer(layer);
        return () => closeLayer(layer);
    });
    return <View ref={registerWhileMounted} pointerEvents="none" className="absolute" />;
}

type OverlayPanelProps = React.ComponentProps<typeof NativeOnlyAnimatedView> & {
    children?: React.ReactNode;
    returnFocusRef?: FocusTarget;
};

function OverlayPanel({ returnFocusRef, children, ...props }: OverlayPanelProps) {
    const [layer] = React.useState<OverlayLayer>(() => ({ returnFocusRef }));
    const layers = useOpenLayers();
    const behindAnother = layers.includes(layer) && layers.at(-1) !== layer;

    return (
        <NativeOnlyAnimatedView {...props} {...hiddenFromScreenReader(behindAnother)}>
            {children}
            <LayerMarker layer={layer} />
        </NativeOnlyAnimatedView>
    );
}

export type { FocusTarget };
export { OverlayBackground, OverlayPanel };
