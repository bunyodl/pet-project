import { useMutation, useQueryClient } from '@tanstack/react-query';

import { showToast } from '@/shared/ui/show-toast';

import { formatMegabytes } from '../../lib/format-megabytes';
import { clearOfflineData } from '../offline-data-storage';
import { offlineDataKeys } from '../query-keys';

export function useClearOfflineData() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (_freedBytes: number) => clearOfflineData(queryClient),
        onSuccess: (_result, freedBytes) => {
            showToast({
                message: `Offline data cleared · ${formatMegabytes(freedBytes)} freed`,
            });
            return queryClient.invalidateQueries({
                queryKey: offlineDataKeys.size(),
            });
        },
    });
}
