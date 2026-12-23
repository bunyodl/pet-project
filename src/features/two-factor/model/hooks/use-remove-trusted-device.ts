import { useMutation, useQueryClient } from '@tanstack/react-query';

import { twoFactorQueryKeys } from '@/features/two-factor/model/query-keys';

import { removeTrustedDevice } from '@/shared/api/mock/two-factor/get-two-factor';
import { useGetCurrentUser } from '@/shared/hooks/use-get-current-user';
import { requireOnline } from '@/shared/lib/offline/require-online';

export function useRemoveTrustedDevice() {
    const queryClient = useQueryClient();
    const { data: user } = useGetCurrentUser();
    const { mutate } = useMutation({
        mutationFn: (deviceId: string) => removeTrustedDevice(user?.id ?? '', deviceId),
        onSuccess: () =>
            queryClient.invalidateQueries({
                queryKey: twoFactorQueryKeys.status(user?.id ?? ''),
            }),
    });

    return (deviceId: string) => {
        if (user && requireOnline()) {
            mutate(deviceId);
        }
    };
}
