import { useQuery } from '@tanstack/react-query';

import { getAchievements } from '@/shared/api/mock/achievements/get-achievements';
import { useFeature } from '@/shared/hooks/use-feature';

import { achievementsKeys } from '../query-keys';

export function useAchievements() {
    const { enabled } = useFeature('achievements');
    return useQuery({
        queryKey: achievementsKeys.all,
        queryFn: getAchievements,
        enabled,
        networkMode: 'always',
        meta: { persist: false },
    });
}
