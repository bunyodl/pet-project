import { type ReactNode, useState } from 'react';
import {
    type AccessibilityActionEvent,
    type LayoutChangeEvent,
    View,
    type ViewProps,
} from 'react-native';
import {
    GestureDetector,
    useExclusiveGestures,
    useLongPressGesture,
    useTapGesture,
} from 'react-native-gesture-handler';

const BACK_ZONE = 0.3;
const HOLD_MS = 250;

interface StoryPosition {
    index: number;
    count: number;
}

interface StoryTapZonesProps {
    onNext: () => void;
    onBack: () => void;
    onHold: () => void;
    onRelease: () => void;
    children: ReactNode;
    position?: StoryPosition;
    className?: string;
}

function storyZoneA11y(
    position: StoryPosition | undefined,
    onNext: () => void,
    onBack: () => void,
): ViewProps {
    if (!position) {
        return {};
    }
    return {
        accessible: true,
        role: 'slider',
        'aria-label': `Slide ${position.index + 1} of ${position.count}`,
        accessibilityActions: [
            { name: 'increment', label: 'Next slide' },
            { name: 'decrement', label: 'Previous slide' },
        ],
        onAccessibilityAction: (event: AccessibilityActionEvent) => {
            if (event.nativeEvent.actionName === 'increment') {
                onNext();
            } else if (event.nativeEvent.actionName === 'decrement') {
                onBack();
            }
        },
    };
}

function StoryTapZones({
    onNext,
    onBack,
    onHold,
    onRelease,
    children,
    position,
    className,
}: StoryTapZonesProps) {
    const [width, setWidth] = useState(0);
    const tap = useTapGesture({
        runOnJS: true,
        onActivate: event => {
            if (event.x < width * BACK_ZONE) {
                onBack();
            } else {
                onNext();
            }
        },
    });
    const hold = useLongPressGesture({
        runOnJS: true,
        minDuration: HOLD_MS,
        onActivate: onHold,
        onDeactivate: onRelease,
    });
    const gesture = useExclusiveGestures(hold, tap);

    return (
        <GestureDetector gesture={gesture}>
            <View
                {...storyZoneA11y(position, onNext, onBack)}
                className={className}
                onLayout={(event: LayoutChangeEvent) => setWidth(event.nativeEvent.layout.width)}
            >
                {children}
            </View>
        </GestureDetector>
    );
}

export type { StoryTapZonesProps };
export { StoryTapZones };
