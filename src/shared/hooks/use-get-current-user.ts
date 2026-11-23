import { useQuery } from '@tanstack/react-query';

import { authClient } from '@/shared/lib/session/auth-client';
import type { UserDetails } from '@/shared/lib/session/auth-types';
import { userQueryKeys } from '@/shared/lib/user-query-keys';

interface UseGetCurrentUserOptions {
    enabled?: boolean;
}

/** `null` when signed out; `undefined` while the first answer is pending. */
export function useGetCurrentUser({
    enabled = true,
}: UseGetCurrentUserOptions = {}) {
    return useQuery({
        queryKey: userQueryKeys.me(),
        queryFn: async () => {
            const { data, error } = await authClient.getSession();
            if (error) throw error;
            return (data?.user ?? null) as UserDetails | null;
        },
        staleTime: 1000 * 60 * 5,
        enabled,
    });
}
