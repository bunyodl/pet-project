import { useNotificationSettings } from '@/features/notification-settings';

import { buildGuestLinks } from '../../lib/build-guest-links';

export function useGuestLinks() {
    const { data: notifications } = useNotificationSettings();
    const notificationsValue = notifications
        ? notifications.push
            ? 'On'
            : 'Off'
        : undefined;

    return buildGuestLinks(notificationsValue);
}
