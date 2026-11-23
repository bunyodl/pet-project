import { userQueryKeys } from '@/shared/lib/user-query-keys';

export const notificationSettingsQueryKeys = {
    detail: (ownerId: string) =>
        [...userQueryKeys.all, 'notification-settings', ownerId] as const,
} as const;
