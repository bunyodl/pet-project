import { useMutation, useQueryClient } from '@tanstack/react-query';

import { useSettingsOwner } from '@/features/notification-settings/model/hooks/use-settings-owner';
import { notificationSettingsQueryKeys } from '@/features/notification-settings/model/query-keys';

import type { NotificationSettings } from '@/shared/api/mock/notification-settings/notification-settings';
import { updateNotificationSettings } from '@/shared/api/mock/notification-settings/update-notification-settings';
import { showToast } from '@/shared/ui/show-toast';

const SAVE_FAILED_MESSAGE = 'We couldn’t save your notification settings. Try again.';

type Patch = Partial<NotificationSettings>;

export function useUpdateNotificationSettings() {
    const queryClient = useQueryClient();
    const ownerId = useSettingsOwner() ?? '';
    const queryKey = notificationSettingsQueryKeys.detail(ownerId);

    return useMutation({
        mutationFn: (patch: Patch) => updateNotificationSettings(ownerId, patch),
        onMutate: patch => {
            const previous = queryClient.getQueryData<NotificationSettings>(queryKey);
            if (previous) {
                queryClient.setQueryData(queryKey, { ...previous, ...patch });
            }
            return { previous };
        },
        onError: (_error, _patch, context) => {
            if (context?.previous) {
                queryClient.setQueryData(queryKey, context.previous);
            }
            showToast({ message: SAVE_FAILED_MESSAGE, tone: 'loss' });
        },
    });
}
