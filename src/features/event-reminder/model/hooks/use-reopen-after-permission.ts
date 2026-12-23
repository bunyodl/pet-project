import { useIsFocused } from 'expo-router';
import { useState } from 'react';

import { useNotificationPermission } from './use-notification-permission';

export function useReopenAfterPermission() {
    const [waiting, setWaiting] = useState(false);
    const focused = useIsFocused();
    const { granted } = useNotificationPermission(waiting && focused);

    return {
        reopen: waiting && focused && granted,
        waitForPermission: () => setWaiting(true),
        stopWaiting: () => setWaiting(false),
    };
}
