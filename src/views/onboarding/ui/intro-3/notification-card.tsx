import type { ReactNode } from 'react';
import { View } from 'react-native';
import Animated, { useReducedMotion } from 'react-native-reanimated';

import { NOTIFICATION_SHADOW } from '@/views/onboarding/config/intro-3/notification-motion';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

interface NotificationCardProps {
    motion: object;
    className: string;
    leading: ReactNode;
    title: string;
    detail: string;
}

export function NotificationCard({
    motion,
    className,
    leading,
    title,
    detail,
}: NotificationCardProps) {
    const reduced = useReducedMotion();
    if (reduced) {
        return null;
    }

    return (
        <Animated.View
            aria-hidden
            className={cn(
                'bg-on-dark-fill absolute inset-x-6 flex-row gap-3 rounded-[18px] p-4',
                className,
            )}
            style={[{ boxShadow: NOTIFICATION_SHADOW }, motion]}
        >
            {leading}
            <View className="flex-1 gap-[3px]">
                <View className="flex-row justify-between">
                    <Text className="text-on-dark shrink text-sm leading-[1.21] font-semibold">
                        {title}
                    </Text>
                    <Text className="text-on-dark/60 text-xs leading-[1.21]">now</Text>
                </View>
                <Text
                    numberOfLines={1}
                    adjustsFontSizeToFit
                    minimumFontScale={0.9}
                    className="text-on-dark/78 text-[13px] leading-[1.21]"
                >
                    {detail}
                </Text>
            </View>
        </Animated.View>
    );
}
