import { useState } from 'react';

import { requestPushPermission } from '@/features/notification-settings/lib/request-push-permission';

export function usePushSwitch(savePush: (push: boolean) => void) {
    const [denied, setDenied] = useState(false);

    const change = async (next: boolean) => {
        if (!next) {
            setDenied(false);
            savePush(false);
            return;
        }
        const granted = await requestPushPermission();
        setDenied(!granted);
        if (granted) {
            savePush(true);
        }
    };

    return { denied, change };
}
