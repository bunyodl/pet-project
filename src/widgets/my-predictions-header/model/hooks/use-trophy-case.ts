import { useQuery } from '@tanstack/react-query';

import { useAchievementPins } from '@/features/achievement-pins';

import { getAchievements } from '@/shared/api/mock/achievements/get-achievements';
import { selectTrophyCase } from '@/shared/api/mock/achievements/select-trophy-case';
import { useFeature } from '@/shared/hooks/use-feature';

import { myPredictionsHeaderKeys } from '../query-keys';

export function useTrophyCase() {
    const { enabled } = useFeature('achievements');
    const { pins } = useAchievementPins();
    const { data } = useQuery({
        queryKey: myPredictionsHeaderKeys.achievements(),
        queryFn: getAchievements,
        enabled,
        networkMode: 'always',
        meta: { persist: false },
    });

    if (!enabled || data === undefined) {
        return null;
    }

    return {
        trophies: selectTrophyCase(data, pins),
        earned: data.filter(entry => entry.earnedAt !== null).length,
        total: data.length,
    };
}
