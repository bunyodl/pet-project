import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { useState } from 'react';

import {
    type Favourites,
    writeFavourites,
} from '@/views/onboarding/lib/favourites-storage';
import { readNotifPrimeAsked } from '@/views/onboarding/lib/notif-prime-storage';
import { SAVED_FAVOURITES_KEY } from '@/views/onboarding/model/hooks/use-saved-favourites';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import { routes } from '@/shared/config/routes';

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
        router.replace(askForAlerts ? routes.notifPrime : routes.home);
    };

    return { finish, saving };
}
