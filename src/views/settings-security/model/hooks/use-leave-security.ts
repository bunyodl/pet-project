import { useRouter } from 'expo-router';

import { routes } from '@/shared/config/routes';

export function useLeaveSecurity() {
    const router = useRouter();

    return () =>
        router.canGoBack()
            ? router.back()
            : router.replace(routes.settings.index);
}
