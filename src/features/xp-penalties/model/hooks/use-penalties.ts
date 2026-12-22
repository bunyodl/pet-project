import { useQuery } from '@tanstack/react-query';

import { getPenalties } from '@/shared/api/mock/penalties/get-penalties';
import { useFeature } from '@/shared/hooks/use-feature';

import { penaltiesKeys } from '../query-keys';

export function usePenalties() {
    const { enabled } = useFeature('penalties');

    return useQuery({
        queryKey: penaltiesKeys.all,
        queryFn: getPenalties,
        enabled,
        networkMode: 'always',
        meta: { persist: false },
    });
}
