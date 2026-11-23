import { useLocalSearchParams } from 'expo-router';

import { AUTH_REDIRECT_QUERY_PARAM } from '@/shared/config/auth';
import { getSafeRedirectPath } from '@/shared/lib/urls/get-safe-redirect-path';

export function useSignInReturnTo(): string {
    const params = useLocalSearchParams<{
        [AUTH_REDIRECT_QUERY_PARAM]?: string | string[];
    }>();
    const param = params[AUTH_REDIRECT_QUERY_PARAM];

    return getSafeRedirectPath(
        (Array.isArray(param) ? param[0] : param) ?? null,
    );
}
