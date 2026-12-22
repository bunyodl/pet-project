import { Pressable } from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withTiming,
} from 'react-native-reanimated';

import type { Tab } from '@/widgets/tab-bar/config/tabs';

import { FIXED_BOX_FONT_SIZE_MULTIPLIER } from '@/shared/config/accessibility';
import { cn } from '@/shared/lib/class-names/cn';
import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

const PRESSED_OPACITY = 0.7;
const PRESS_MS = 100;

type TabBarItemProps = {
    tab: Tab;
    isActive: boolean;
    onPress: () => void;
};

export function TabBarItem({ tab, isActive, onPress }: TabBarItemProps) {
    const opacity = useSharedValue(1);
    const style = useAnimatedStyle(() => ({ opacity: opacity.value }));
    const fadeTo = (value: number) => {
        opacity.value = withTiming(value, { duration: PRESS_MS });
    };

    return (
        <Pressable
            accessibilityRole="link"
            accessibilityLabel={tab.label}
            accessibilityState={{ selected: isActive }}
            aria-current={isActive ? 'page' : undefined}
            className="min-h-11 flex-1"
            onPress={onPress}
            onPressIn={() => fadeTo(PRESSED_OPACITY)}
            onPressOut={() => fadeTo(1)}
        >
            <Animated.View
                className="items-center gap-1 py-[6px]"
                style={style}
            >
                <Icon
                    as={tab.icon}
                    className={cn(
                        'size-6',
                        isActive ? 'text-primary-text' : 'text-text-muted',
                    )}
                    stroke="light"
                />
                <Text
                    maxFontSizeMultiplier={FIXED_BOX_FONT_SIZE_MULTIPLIER}
                    className={cn(
                        'text-tab-label',
                        isActive
                            ? 'text-primary-text font-semibold'
                            : 'text-text-muted font-medium',
                    )}
                >
                    {tab.label}
                </Text>
            </Animated.View>
        </Pressable>
    );
}
