import { CircleAlert } from 'lucide-react-native';
import { ScrollView, View } from 'react-native';

import { NotificationSettingsHeader } from '@/views/settings-notifications/ui/notification-settings-header';
import { NotificationSettingsSkeleton } from '@/views/settings-notifications/ui/notification-settings-skeleton';

import {
    NotificationSettingsForm,
    useNotificationSettings,
} from '@/features/notification-settings';

import { Button } from '@/shared/ui/button';
import { EmptyState } from '@/shared/ui/empty-state';
import { ScreenEnter } from '@/shared/ui/screen-enter';

export function SettingsNotificationsView() {
    const { data, isError, refetch } = useNotificationSettings();

    return (
        <View className="bg-surface-subtle flex-1">
            <ScreenEnter>
                <ScrollView contentContainerClassName="gap-6 px-4 pb-10">
                    <NotificationSettingsHeader />
                    {data ? (
                        <NotificationSettingsForm settings={data} />
                    ) : isError ? (
                        <EmptyState
                            tone="error"
                            icon={CircleAlert}
                            title="Something Went Wrong"
                            message="We could not load this right now. Try again in a moment."
                        >
                            <Button onPress={() => refetch()}>Try Again</Button>
                        </EmptyState>
                    ) : (
                        <NotificationSettingsSkeleton />
                    )}
                </ScrollView>
            </ScreenEnter>
        </View>
    );
}
