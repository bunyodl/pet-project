import { useLeaveAuthFlow } from '@/entities/user';

import { requireOnline } from '@/shared/lib/offline/require-online';
import { getSafeRedirectPath } from '@/shared/lib/urls/get-safe-redirect-path';

import { useAppleSignInMutation } from './use-apple-sign-in-mutation';

export function useAppleSignIn(redirectTo: string | null) {
    const { mutateAsync, isPending } = useAppleSignInMutation();
    const leave = useLeaveAuthFlow();
    const target = getSafeRedirectPath(redirectTo);

    return async () => {
        if (isPending || !requireOnline()) {
            return;
        }
        const user = await mutateAsync().catch(() => 'failed' as const);
        if (user !== 'cancelled' && user !== 'failed') {
            leave(target);
        }
    };
}
