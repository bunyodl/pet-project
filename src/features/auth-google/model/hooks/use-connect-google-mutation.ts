import { useMutation } from '@tanstack/react-query';

import { runGoogleAuthCall } from '../../lib/google-auth-errors';
import { startGoogleFlow } from '../../lib/start-google-flow';

/** The settings screen Google sends the user back to. */
const CONNECTED_ACCOUNTS_PATH = '/me/settings?tab=profile';

export function useConnectGoogleMutation() {
    return useMutation({
        mutationFn: () =>
            runGoogleAuthCall('connect', () =>
                startGoogleFlow('connect', {
                    redirectTo: CONNECTED_ACCOUNTS_PATH,
                }),
            ),
    });
}
