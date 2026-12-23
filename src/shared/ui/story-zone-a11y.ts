import type { AccessibilityActionEvent, ViewProps } from 'react-native';

interface StoryPosition {
    index: number;
    count: number;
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

export type { StoryPosition };
export { storyZoneA11y };
