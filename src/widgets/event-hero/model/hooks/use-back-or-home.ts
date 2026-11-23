import { useRouter } from 'expo-router';

import { routes } from '@/shared/config/routes';

export function useBackOrHome() {
    const router = useRouter();

    return () => {
        if (router.canGoBack()) {
            router.back();
        } else {
            router.replace(routes.home);
        }
    };
}
