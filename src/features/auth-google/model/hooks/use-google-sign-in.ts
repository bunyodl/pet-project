import { getSafeRedirectPath } from '@/shared/lib/urls/get-safe-redirect-path';

import { useGoogleSignInMutation } from './use-google-sign-in-mutation';

export function useGoogleSignIn(redirectTo: string | null) {
    const { mutateAsync } = useGoogleSignInMutation(
        getSafeRedirectPath(redirectTo),
    );

    return () => mutateAsync().catch(() => undefined);
}
