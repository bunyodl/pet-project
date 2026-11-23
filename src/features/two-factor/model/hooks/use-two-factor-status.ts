import { skipToken, useQuery } from '@tanstack/react-query';

import { twoFactorQueryKeys } from '@/features/two-factor/model/query-keys';

import { getTwoFactorStatus } from '@/shared/api/mock/two-factor/get-two-factor';
import { useFeature } from '@/shared/hooks/use-feature';
import { useGetCurrentUser } from '@/shared/hooks/use-get-current-user';

export function useTwoFactorStatus() {
    const { enabled } = useFeature('twoFactor');
    const { data: user } = useGetCurrentUser();
    const userId = user?.id;

    return useQuery({
        queryKey: twoFactorQueryKeys.status(userId ?? ''),
        queryFn:
            userId === undefined ? skipToken : () => getTwoFactorStatus(userId),
        enabled,
        meta: { persist: false },
    });
}
