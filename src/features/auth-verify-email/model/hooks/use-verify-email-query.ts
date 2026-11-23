import { useQuery, useQueryClient } from '@tanstack/react-query';

import { userQueryKeys } from '@/shared/lib/user-query-keys';

import { verifyEmail } from '../../api/verify-email';

export function useVerifyEmailQuery(token: string | undefined) {
    const queryClient = useQueryClient();

    return useQuery({
        queryKey: ['verify-email', token],
        enabled: Boolean(token),
        retry: false,
        staleTime: Number.POSITIVE_INFINITY,
        gcTime: 0,
        meta: { persist: false },
        queryFn: async () => {
            const verified = await verifyEmail(token ?? '');
            void queryClient.invalidateQueries({
                queryKey: userQueryKeys.me(),
            });
            return verified;
        },
    });
}
