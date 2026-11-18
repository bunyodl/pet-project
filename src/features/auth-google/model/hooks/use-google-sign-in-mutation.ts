import { useMutation } from '@tanstack/react-query';

import { runGoogleAuthCall } from '../../lib/google-auth-errors';
import { startGoogleFlow } from '../../lib/start-google-flow';

/** Leaves for Google; the user comes back signed in to `redirectTo`. */
export function useGoogleSignInMutation(redirectTo: string) {
    return useMutation({
        mutationFn: () =>
            runGoogleAuthCall('signIn', () =>
                startGoogleFlow('signIn', { redirectTo }),
            ),
    });
}
