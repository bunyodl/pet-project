import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { useState } from 'react';

import { SAVED_FAVOURITES_KEY } from '@/views/onboarding/model/hooks/use-saved-favourites';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import {
    type Favourites,
    writeFavourites,
} from '@/shared/lib/preferences/favourites-storage';
import { readNotifPrimeAsked } from '@/shared/lib/preferences/notif-prime-storage';

export function useFinishPersonalize() {
    const router = useRouter();
    const queryClient = useQueryClient();
    const [saving, setSaving] = useState(false);

    const finish = async (favourites: Favourites) => {
        setSaving(true);
        await writeFavourites(favourites);
        queryClient.setQueryData(SAVED_FAVOURITES_KEY, favourites);
        const askForAlerts =
            isFeatureEnabled('pushNotifications') &&
            !(await readNotifPrimeAsked());
        router.replace(askForAlerts ? '/notif-prime' : '/');
    };

    return { finish, saving };
}
