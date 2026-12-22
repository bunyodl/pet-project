import { useLeaveAuthFlow } from '@/entities/user';

import { requireOnline } from '@/shared/lib/offline/require-online';
import { getSafeRedirectPath } from '@/shared/lib/urls/get-safe-redirect-path';

import { useGoogleSignInMutation } from './use-google-sign-in-mutation';

export function useGoogleSignIn(redirectTo: string | null) {
    const { mutateAsync, isPending } = useGoogleSignInMutation();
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
