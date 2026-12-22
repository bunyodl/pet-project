import { useQuery } from '@tanstack/react-query';

import { listLinkedAccounts } from '@/features/security-settings/api/list-linked-accounts';
import { toConnectedAccounts } from '@/features/security-settings/lib/to-connected-accounts';

import { userQueryKeys } from '@/shared/lib/user-query-keys';

export function useConnectedAccounts() {
    return useQuery({
        queryKey: userQueryKeys.accounts(),
        queryFn: listLinkedAccounts,
        select: toConnectedAccounts,
        meta: { persist: false },
    });
}
