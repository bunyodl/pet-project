import { useRouter } from 'expo-router';

import { useLeaveAuthFlow } from '@/entities/user';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import { routes } from '@/shared/config/routes';
import type { SessionUser } from '@/shared/lib/session/auth-types';

export function useAfterSignUp(redirectTo: string) {
    const router = useRouter();
    const leave = useLeaveAuthFlow();

    return (user: SessionUser) => {
        if (user.emailVerified && !isFeatureEnabled('personalize')) {
            leave(redirectTo);
            return;
        }
        router.replace({
            pathname: routes.verifyEmail,
            params: { email: user.email },
        });
    };
}
