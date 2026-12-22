import { useRouter } from 'expo-router';

import { routes } from '@/shared/config/routes';

export function useLeaveUnitsSettings() {
    const router = useRouter();

    return () =>
        router.canGoBack()
            ? router.back()
            : router.replace(routes.settings.index);
}
