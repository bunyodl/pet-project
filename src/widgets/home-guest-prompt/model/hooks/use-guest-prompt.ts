import { useQuery, useQueryClient } from '@tanstack/react-query';

import { useGetCurrentUser } from '@/shared/hooks/use-get-current-user';
import { userQueryKeys } from '@/shared/lib/user-query-keys';

const DISMISSED_KEY = [...userQueryKeys.all, 'guest-prompt-dismissed'];

export function useGuestPrompt() {
    const queryClient = useQueryClient();
    const { data: user } = useGetCurrentUser();
    const dismissed = useQuery({
        queryKey: DISMISSED_KEY,
        queryFn: () => false,
        staleTime: Number.POSITIVE_INFINITY,
        gcTime: Number.POSITIVE_INFINITY,
    });

    return {
        visible: user === null && dismissed.data === false,
        dismiss: () => queryClient.setQueryData(DISMISSED_KEY, true),
    };
}
