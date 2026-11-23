import { useRouter } from 'expo-router';

import { routes } from '@/shared/config/routes';

export function useLeaveAuthFlow(): (redirectTo: string) => void {
    const router = useRouter();

    return (redirectTo: string) =>
        router.dismissTo(routes.fromPath(redirectTo));
}
