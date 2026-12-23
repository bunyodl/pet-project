import { CircleAlert } from 'lucide-react-native';

import { NotificationSettingsSkeleton } from '@/views/settings-notifications/ui/notification-settings-skeleton';

import {
    NotificationSettingsForm,
    useNotificationSettings,
} from '@/features/notification-settings';

import { Button } from '@/shared/ui/button';
import { EmptyState } from '@/shared/ui/empty-state';

export function NotificationSettingsBody() {
    const { data, isError, refetch } = useNotificationSettings();

    if (data) {
        return <NotificationSettingsForm settings={data} />;
    }
    if (!isError) {
        return <NotificationSettingsSkeleton />;
    }
    return (
        <EmptyState
            tone="error"
            icon={CircleAlert}
            title="Something Went Wrong"
            message="We could not load this right now. Try again in a moment."
        >
            <Button onPress={() => refetch()}>Try Again</Button>
        </EmptyState>
    );
}
