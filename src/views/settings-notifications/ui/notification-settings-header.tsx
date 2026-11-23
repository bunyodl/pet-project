import { View } from 'react-native';

import { useLeaveNotificationSettings } from '@/views/settings-notifications/model/hooks/use-leave-notification-settings';

import { ScreenHeader } from '@/shared/ui/screen-header';
import { Text } from '@/shared/ui/text';

export function NotificationSettingsHeader() {
    const leave = useLeaveNotificationSettings();

    return (
        <View className="gap-2">
            <ScreenHeader backLabel="Settings" onBack={leave} />
            <Text
                role="heading"
                aria-level={1}
                className="text-display font-semibold"
            >
                Notifications
            </Text>
        </View>
    );
}
