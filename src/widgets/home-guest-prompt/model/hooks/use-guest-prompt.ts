import { useQuery, useQueryClient } from '@tanstack/react-query';

import { useGetCurrentUser } from '@/shared/hooks/use-get-current-user';
import { reportError } from '@/shared/lib/error-reporter';
import { queryCacheStorage } from '@/shared/lib/offline/storage';
import { GUEST_PROMPT_DISMISSED_STORAGE_KEY } from '@/shared/lib/session/guest-prompt-storage-key';
import { userQueryKeys } from '@/shared/lib/user-query-keys';

const DISMISSED_KEY = [...userQueryKeys.all, 'guest-prompt-dismissed'];

export function useGuestPrompt() {
    const queryClient = useQueryClient();
    const { data: user } = useGetCurrentUser();
    const dismissed = useQuery({
        queryKey: DISMISSED_KEY,
        queryFn: async () =>
            (await queryCacheStorage.getItem(
                GUEST_PROMPT_DISMISSED_STORAGE_KEY,
            )) === '1',
        staleTime: Number.POSITIVE_INFINITY,
        gcTime: Number.POSITIVE_INFINITY,
        networkMode: 'always',
        meta: { persist: false },
    });

    return {
        visible: user === null && dismissed.data === false,
        dismiss: () => {
            queryClient.setQueryData(DISMISSED_KEY, true);
            queryCacheStorage
                .setItem(GUEST_PROMPT_DISMISSED_STORAGE_KEY, '1')
                .catch(reportError);
        },
    };
}
