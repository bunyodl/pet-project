import * as React from 'react';
import { AccessibilityInfo, Platform, View } from 'react-native';

import { NativeOnlyAnimatedView } from '@/shared/ui/native-only-animated-view';

type FocusTarget = React.RefObject<React.ComponentRef<typeof View> | null>;

interface OverlayLayer {
    id: string;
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
    if (openLayers.at(-1)?.id === layer.id) {
        focusAfterClose = layer;
    }
    setOpenLayers(openLayers.filter(open => open.id !== layer.id));
}

function returnFocusOnceClosed(layers: readonly OverlayLayer[]) {
    const closed = focusAfterClose;
    if (closed === undefined || layers.some(open => open.id === closed.id)) {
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

function useOverlayLayer(returnFocusRef: FocusTarget | undefined) {
    const id = React.useId();
    const layers = useOpenLayers();

    React.useEffect(() => {
        const layer = { id, returnFocusRef };
        openLayer(layer);
        return () => closeLayer(layer);
    }, [id, returnFocusRef]);

    const top = layers.at(-1);
    return top !== undefined && top.id !== id;
}

function OverlayBackground({ children }: { children: React.ReactNode }) {
    const layers = useOpenLayers();

    React.useEffect(() => returnFocusOnceClosed(layers), [layers]);

    return (
        <View collapsable={false} className="flex-1" {...hiddenFromScreenReader(layers.length > 0)}>
            {children}
        </View>
    );
}

type OverlayPanelProps = React.ComponentProps<typeof NativeOnlyAnimatedView> & {
    returnFocusRef?: FocusTarget;
};

function OverlayPanel({ returnFocusRef, ...props }: OverlayPanelProps) {
    const behindAnother = useOverlayLayer(returnFocusRef);
    return <NativeOnlyAnimatedView {...props} {...hiddenFromScreenReader(behindAnother)} />;
}

export type { FocusTarget };
export { OverlayBackground, OverlayPanel };
