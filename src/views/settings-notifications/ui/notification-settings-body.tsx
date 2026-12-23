import CircleAlert from 'lucide-react-native/icons/circle-alert';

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
            message="This didn't load. Give it a moment, then try again."
        >
            <Button onPress={() => refetch()}>Try Again</Button>
        </EmptyState>
    );
}
