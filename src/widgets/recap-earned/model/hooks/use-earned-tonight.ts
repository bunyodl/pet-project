import { useQuery } from '@tanstack/react-query';

import { getEarnedTonight } from '@/shared/api/mock/achievement-unlock/get-achievement-unlock';
import { useFeature } from '@/shared/hooks/use-feature';

import { EARNED_SHOWN } from '../../config/recap-earned-config';
import { recapEarnedKeys } from '../query-keys';

export function useEarnedTonight(eventSlug: string) {
    const { enabled } = useFeature('achievements');
    const { data } = useQuery({
        queryKey: recapEarnedKeys.tonight(eventSlug),
        queryFn: getEarnedTonight,
        enabled,
        networkMode: 'always',
        meta: { persist: false },
    });

    return enabled && data ? data.slice(0, EARNED_SHOWN) : [];
}
