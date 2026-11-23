import { useMutation } from '@tanstack/react-query';

import { requestPasswordReset } from '@/entities/user';

export function useSetPasswordLinkMutation() {
    return useMutation({
        meta: { silentError: true },
        mutationFn: ({ email }: { email: string }) =>
            requestPasswordReset(email),
    });
}
