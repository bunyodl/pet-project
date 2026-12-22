import { useRouter } from 'expo-router';

import { routes } from '@/shared/config/routes';

export function useBackToSignIn() {
    const router = useRouter();

    return () =>
        router.canGoBack() ? router.back() : router.replace(routes.signIn());
}
