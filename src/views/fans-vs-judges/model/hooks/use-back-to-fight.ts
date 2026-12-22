import { useRouter } from 'expo-router';

import { routes } from '@/shared/config/routes';

export function useBackToFight(fightId: number) {
    const router = useRouter();

    return () =>
        router.canGoBack()
            ? router.back()
            : router.replace(routes.fight(String(fightId)));
}
