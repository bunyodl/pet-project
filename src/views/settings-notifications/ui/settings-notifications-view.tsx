import { ScrollView, View } from 'react-native';

import { NotificationSettingsBody } from '@/views/settings-notifications/ui/notification-settings-body';
import { NotificationSettingsHeader } from '@/views/settings-notifications/ui/notification-settings-header';

import { ScreenEnter } from '@/shared/ui/screen-enter';

export function SettingsNotificationsView() {
    return (
        <View className="bg-surface-subtle flex-1">
            <ScreenEnter>
                <ScrollView contentContainerClassName="gap-6 px-4 pb-10">
                    <NotificationSettingsHeader />
                    <NotificationSettingsBody />
                </ScrollView>
            </ScreenEnter>
        </View>
    );
}
