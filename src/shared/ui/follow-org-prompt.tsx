import { View } from 'react-native';
import Animated, { useReducedMotion } from 'react-native-reanimated';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import { motion, riseOffset } from '@/shared/config/motion';
import { cn } from '@/shared/lib/class-names/cn';
import { Pill } from '@/shared/ui/pill';
import { Text } from '@/shared/ui/text';

const RISE_IN = {
    animationName: {
        from: { opacity: 0, transform: [{ translateY: riseOffset }] },
        to: { opacity: 1, transform: [{ translateY: 0 }] },
    },
    animationDuration: motion.fast,
    animationTimingFunction: 'ease',
    animationFillMode: 'both',
} as const;

interface FollowOrgPromptProps {
    name: string;
    onTurnOn: () => void;
    onDismiss: () => void;
    variant?: 'default' | 'plain';
    className?: string;
}

function FollowOrgPrompt({
    name,
    onTurnOn,
    onDismiss,
    variant = 'default',
    className,
}: FollowOrgPromptProps) {
    const plain = variant === 'plain';
    const reduced = useReducedMotion();

    if (!isFeatureEnabled('follow')) {
        return null;
    }

    return (
        <Animated.View
            style={reduced ? undefined : RISE_IN}
            role="status"
            accessibilityLiveRegion="polite"
            className={cn('bg-primary-tint gap-2.5 rounded-lg p-3.5', className)}
        >
            <Text className="text-body text-ink font-semibold">
                {`Get notified when ${name} announces events?`}
            </Text>
            <View className="flex-row gap-2">
                <Pill className="h-10" textClassName="text-body-sm" onPress={onTurnOn}>
                    Turn On
                </Pill>
                <Pill
                    variant="off"
                    className={cn('h-10', plain && 'border-0 bg-transparent')}
                    textClassName={cn('text-body-sm', plain && 'text-text-secondary font-medium')}
                    onPress={onDismiss}
                >
                    Not Now
                </Pill>
            </View>
        </Animated.View>
    );
}

export type { FollowOrgPromptProps };
export { FollowOrgPrompt };
