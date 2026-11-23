import type { LayoutPosition } from '@rn-primitives/hooks';
import { Pressable } from 'react-native';

export function DismissLayers({
    anchor: { pageX, pageY, width, height },
    onDismiss,
}: {
    anchor: LayoutPosition;
    onDismiss: () => void;
}) {
    const layers = {
        above: { top: 0, left: 0, right: 0, height: pageY },
        below: { top: pageY + height, left: 0, right: 0, bottom: 0 },
        left: { top: pageY, height, left: 0, width: pageX },
        right: { top: pageY, height, left: pageX + width, right: 0 },
    };
    return Object.entries(layers).map(([key, frame]) => (
        <Pressable
            key={key}
            accessible={false}
            onPressIn={onDismiss}
            className="absolute"
            style={frame}
        />
    ));
}
