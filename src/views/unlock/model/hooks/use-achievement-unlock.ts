import { useQuery } from '@tanstack/react-query';

import { getAchievementUnlock } from '@/shared/api/mock/achievement-unlock/get-achievement-unlock';
import { useFeature } from '@/shared/hooks/use-feature';

import { unlockKeys } from '../query-keys';

export function useAchievementUnlock(wanted: boolean) {
    const { enabled } = useFeature('achievements');
    const { data, isPending } = useQuery({
        queryKey: unlockKeys.achievement(),
        queryFn: getAchievementUnlock,
        enabled: enabled && wanted,
        networkMode: 'always',
        meta: { persist: false },
    });

    return {
        achievement: enabled ? (data ?? null) : null,
        settled: !enabled || !isPending,
    };
}
