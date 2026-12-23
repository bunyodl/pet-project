import { WifiOff } from 'lucide-react-native';

import { buildSettingsGroups } from '@/views/settings/lib/build-settings-groups';

import { useNotificationSettings } from '@/features/notification-settings';
import { formatMegabytes, useOfflineDataSize } from '@/features/offline-data';

import { useGetCurrentUser } from '@/entities/user';

import { useIsOnline } from '@/shared/hooks/use-is-online';
import { useUnitPreference } from '@/shared/hooks/use-unit-preference';
import { UNIT_PREFERENCE_NAMES } from '@/shared/lib/units/unit-system';
import { NEEDS_CONNECTION_MESSAGE } from '@/shared/ui/offline-disabled-button';
import { showToast } from '@/shared/ui/show-toast';

function showNeedsConnection() {
    showToast({ message: NEEDS_CONNECTION_MESSAGE, icon: WifiOff });
}

function pushValue(push: boolean | undefined): string | undefined {
    if (push === undefined) {
        return undefined;
    }
    return push ? 'On' : 'Off';
}

export function useSettingsGroups() {
    const { data: user } = useGetCurrentUser();
    const { data: notifications } = useNotificationSettings();
    const online = useIsOnline();
    const unitPreference = useUnitPreference();
    const { data: offlineSize } = useOfflineDataSize();

    return buildSettingsGroups({
        signedIn: Boolean(user),
        online,
        userName: user?.name,
        notificationsValue: pushValue(notifications?.push),
        unitsValue: UNIT_PREFERENCE_NAMES[unitPreference],
        offlineDataValue: offlineSize ? formatMegabytes(offlineSize.totalBytes) : undefined,
        onNeedsConnection: showNeedsConnection,
    });
}
