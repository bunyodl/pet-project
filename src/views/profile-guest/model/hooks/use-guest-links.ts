import { useNotificationSettings } from '@/features/notification-settings';

import { buildGuestLinks } from '../../lib/build-guest-links';

export function useGuestLinks() {
    const { data: notifications } = useNotificationSettings();
    if (!notifications) {
        return buildGuestLinks(undefined);
    }
    return buildGuestLinks(notifications.push ? 'On' : 'Off');
}
