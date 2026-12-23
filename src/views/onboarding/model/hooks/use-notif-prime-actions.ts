import { useRouter } from 'expo-router';
import { useState } from 'react';

import { markNotifPrimeAsked } from '@/views/onboarding/lib/notif-prime-storage';
import { requestAlertPermission } from '@/views/onboarding/model/notif-prime/request-alert-permission';

import { routes } from '@/shared/config/routes';

export function useNotifPrimeActions() {
    const router = useRouter();
    const [busy, setBusy] = useState(false);

    const leave = async (askSystem: boolean) => {
        setBusy(true);
        await markNotifPrimeAsked();
        if (askSystem) {
            await requestAlertPermission();
        }
        router.replace(routes.home);
    };

    return {
        busy,
        turnOn: () => leave(true),
        maybeLater: () => leave(false),
    };
}
