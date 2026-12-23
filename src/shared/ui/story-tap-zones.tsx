import { type ReactNode, useState } from 'react';
import { type LayoutChangeEvent, View } from 'react-native';
import {
    GestureDetector,
    useExclusiveGestures,
    useLongPressGesture,
    useTapGesture,
} from 'react-native-gesture-handler';

import { BACK_ZONE, HOLD_MS } from '@/shared/config/kit/story-tap-zones';
import { type StoryPosition, storyZoneA11y } from '@/shared/ui/story-zone-a11y';

interface StoryTapZonesProps {
    onNext: () => void;
    onBack: () => void;
    onHold: () => void;
    onRelease: () => void;
    children: ReactNode;
    position?: StoryPosition;
    className?: string;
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
