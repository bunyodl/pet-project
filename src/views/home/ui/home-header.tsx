import { View } from 'react-native';

import { useUnreadCount } from '@/features/notifications-feed';

import { FeatureGate } from '@/shared/config/feature-flags/feature-gate';
import { useNow } from '@/shared/hooks/use-now';
import { Text } from '@/shared/ui/text';

import { DATE_STEP_MS } from '../config/home-config';
import { formatHeaderDate } from '../lib/format-header-date';
import { BellButton } from './bell-button';

export function HomeHeader() {
    const unreadCount = useUnreadCount();
    const now = useNow(DATE_STEP_MS);

    return (
        <View className="flex-row items-start justify-between gap-4 px-4">
            <View className="flex-1 gap-1">
                <Text className="text-body-sm text-text-muted">
                    {formatHeaderDate(new Date(now))}
                </Text>
                <Text role="heading" aria-level={1} className="text-title font-semibold">
                    This Week in Combat Sports
                </Text>
            </View>
            <FeatureGate name="notificationsFeed">
                <BellButton hasUnread={unreadCount > 0} />
            </FeatureGate>
        </View>
    );
}
