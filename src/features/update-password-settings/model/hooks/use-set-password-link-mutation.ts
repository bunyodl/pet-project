import { useMutation } from '@tanstack/react-query';

import { requestPasswordReset } from '@/entities/user';

/** Emails a Google-only user a reset link, which sets their first password. */
export function useSetPasswordLinkMutation() {
    return useMutation({
        // The prompt shows the failure itself.
        meta: { silentError: true },
        mutationFn: ({ email }: { email: string }) =>
            requestPasswordReset(email),
    });
}
