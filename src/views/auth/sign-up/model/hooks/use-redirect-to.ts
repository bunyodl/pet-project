import { useLocalSearchParams } from 'expo-router';

import { AUTH_REDIRECT_QUERY_PARAM } from '@/shared/config/auth';
import { getSafeRedirectPath } from '@/shared/lib/urls/get-safe-redirect-path';

export function useRedirectTo(): string {
    const params = useLocalSearchParams<{
        [AUTH_REDIRECT_QUERY_PARAM]?: string | string[];
    }>();
    const value = params[AUTH_REDIRECT_QUERY_PARAM];

    return getSafeRedirectPath(
        (Array.isArray(value) ? value[0] : value) ?? null,
    );
}
