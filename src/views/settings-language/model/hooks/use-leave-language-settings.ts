import { useRouter } from 'expo-router';

import { routes } from '@/shared/config/routes';

export function useLeaveLanguageSettings() {
    const router = useRouter();

    return () =>
        router.canGoBack()
            ? router.back()
            : router.replace(routes.settings.index);
}
