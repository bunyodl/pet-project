import { useRouter } from 'expo-router';

import { routes } from '@/shared/config/routes';

export function useBackToStart() {
    const router = useRouter();
    return () => router.dismissTo(routes.twoFactor.start);
}
