import { WifiOff } from 'lucide-react-native';

import { buildSettingsGroups } from '@/views/settings/lib/build-settings-groups';

import { useNotificationSettings } from '@/features/notification-settings';

import { useGetCurrentUser } from '@/entities/user';

import { useIsOnline } from '@/shared/hooks/use-is-online';
import { NEEDS_CONNECTION_MESSAGE } from '@/shared/ui/offline-disabled-button';
import { showToast } from '@/shared/ui/show-toast';

function showNeedsConnection() {
    showToast({ message: NEEDS_CONNECTION_MESSAGE, icon: WifiOff });
}

export function useSettingsGroups() {
    const { data: user } = useGetCurrentUser();
    const { data: notifications } = useNotificationSettings();
    const online = useIsOnline();

    const notificationsValue = notifications
        ? notifications.push
            ? 'On'
            : 'Off'
        : undefined;

    return buildSettingsGroups({
        signedIn: Boolean(user),
        online,
        userName: user?.name,
        notificationsValue,
        onNeedsConnection: showNeedsConnection,
    });
}
