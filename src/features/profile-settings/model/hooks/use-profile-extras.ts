import { useQuery, useQueryClient } from '@tanstack/react-query';

import type { ProfileExtras } from '../../types/profile-extras.type';
import { readProfileExtras, writeProfileExtras } from '../profile-extras-storage';
import { profileExtrasKeys } from '../query-keys';

export function useProfileExtras(userId: string | undefined, enabled: boolean) {
    const queryClient = useQueryClient();
    const active = enabled && userId !== undefined;

    const query = useQuery({
        queryKey: profileExtrasKeys.user(userId ?? ''),
        queryFn: () => readProfileExtras(userId ?? ''),
        enabled: active,
        staleTime: Number.POSITIVE_INFINITY,
        networkMode: 'always',
        meta: { persist: false },
    });

    async function save(extras: ProfileExtras) {
        if (userId === undefined) {
            return;
        }
        await writeProfileExtras(userId, extras);
        queryClient.setQueryData(profileExtrasKeys.user(userId), extras);
    }

    return { extras: query.data, isLoading: active && query.isPending, save };
}
