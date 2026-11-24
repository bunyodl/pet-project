import { useQuery } from '@tanstack/react-query';

import { useSettingsOwner } from '@/features/notification-settings/model/hooks/use-settings-owner';
import { notificationSettingsQueryKeys } from '@/features/notification-settings/model/query-keys';

import { getNotificationSettings } from '@/shared/api/mock/notification-settings/get-notification-settings';
import { useFeature } from '@/shared/hooks/use-feature';

export function useNotificationSettings() {
    const { enabled } = useFeature('pushNotifications');
    const ownerId = useSettingsOwner();

    return useQuery({
        queryKey: notificationSettingsQueryKeys.detail(ownerId ?? ''),
        queryFn: () => getNotificationSettings(ownerId ?? ''),
        enabled: enabled && ownerId !== undefined,
        meta: { persist: false },
    });
}
