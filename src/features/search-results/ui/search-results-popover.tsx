import type { LayoutPosition } from '@rn-primitives/hooks';
import { Portal } from '@rn-primitives/portal';
import { type ComponentRef, useEffect, useId, useRef, useState } from 'react';
import { BackHandler, Keyboard, View } from 'react-native';

import type { SearchResultsPopoverProps } from '../types/search-results-popover.type';
import { DismissLayers } from './search-results-popover/dismiss-layers';
import { Panel } from './search-results-popover/panel';

function measureInto(
    view: ComponentRef<typeof View> | null,
    setAnchor: (anchor: LayoutPosition) => void,
) {
    view?.measure((_x, _y, width, height, pageX, pageY) => {
        setAnchor({ pageX, pageY, width, height });
    });
}

// Four press layers around the box close the panel, so the box keeps focus and the keyboard.
export function SearchResultsPopover({
    isOpen,
    onOpenChange,
    children,
    ...panelProps
}: SearchResultsPopoverProps) {
    const anchorRef = useRef<ComponentRef<typeof View>>(null);
    const [anchor, setAnchor] = useState<LayoutPosition | null>(null);
    const portalName = useId();

    // The box can move when the keyboard opens and the page scrolls to it.
    useEffect(() => {
        if (!isOpen) return;
        const remeasure = () => measureInto(anchorRef.current, setAnchor);
        remeasure();
        const shown = Keyboard.addListener('keyboardDidShow', remeasure);
        const hidden = Keyboard.addListener('keyboardDidHide', remeasure);
        return () => {
            shown.remove();
            hidden.remove();
        };
    }, [isOpen]);

    useEffect(() => {
        if (!isOpen) return;
        const back = BackHandler.addEventListener('hardwareBackPress', () => {
            onOpenChange(false);
            return true;
        });
        return () => back.remove();
    }, [isOpen, onOpenChange]);

    return (
        <>
            <View
                ref={anchorRef}
                collapsable={false}
                onLayout={() => measureInto(anchorRef.current, setAnchor)}
            >
                {children}
            </View>
            {isOpen && anchor ? (
                <Portal name={portalName}>
                    <DismissLayers
                        anchor={anchor}
                        onDismiss={() => onOpenChange(false)}
                    />
                    <Panel
                        anchor={anchor}
                        onItemClick={() => {
                            Keyboard.dismiss();
                            onOpenChange(false);
                        }}
                        {...panelProps}
                    />
                </Portal>
            ) : null}
        </>
    );
}
