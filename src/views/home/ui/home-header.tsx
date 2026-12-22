import { View } from 'react-native';

import { useUnreadCount } from '@/features/notifications-feed';

import { FeatureGate } from '@/shared/config/feature-flags/feature-gate';
import { Text } from '@/shared/ui/text';

import { formatHeaderDate } from '../lib/format-header-date';
import { BellButton } from './bell-button';

export function HomeHeader() {
    const unreadCount = useUnreadCount();

    return (
        <View className="flex-row items-start justify-between gap-4 px-4">
            <View className="flex-1 gap-1">
                <Text className="text-body-sm text-text-muted">
                    {formatHeaderDate(new Date())}
                </Text>
                <Text
                    role="heading"
                    aria-level={1}
                    className="text-title font-semibold"
                >
                    This Week in Combat Sports
                </Text>
            </View>
            <FeatureGate name="notificationsFeed">
                <BellButton hasUnread={unreadCount > 0} />
            </FeatureGate>
        </View>
    );
}
