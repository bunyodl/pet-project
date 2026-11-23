import { useRouter } from 'expo-router';
import { useState } from 'react';

import { requestAlertPermission } from '@/views/onboarding/model/notif-prime/request-alert-permission';

import { markNotifPrimeAsked } from '@/shared/lib/preferences/notif-prime-storage';

export function useNotifPrimeActions() {
    const router = useRouter();
    const [busy, setBusy] = useState(false);

    const leave = async (askSystem: boolean) => {
        setBusy(true);
        await markNotifPrimeAsked();
        if (askSystem) await requestAlertPermission();
        router.replace('/');
    };

    return {
        busy,
        turnOn: () => leave(true),
        maybeLater: () => leave(false),
    };
}
