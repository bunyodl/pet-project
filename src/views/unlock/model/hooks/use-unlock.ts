import { type UnlockKind, useUnlockMoment } from '@/features/prediction-recap';

import { useGetUserPredictionProfile } from '@/entities/prediction';

import { useFeature } from '@/shared/hooks/use-feature';

import { buildUnlockContent } from '../../lib/build-unlock-content';
import { factsFromProfile } from '../../lib/facts-from-profile';
import { useAchievementUnlock } from './use-achievement-unlock';
import { useTopPercent } from './use-top-percent';

export function useUnlock(kind: UnlockKind | null) {
    const moment = useUnlockMoment();
    const { data } = useGetUserPredictionProfile({
        enabled: kind === 'level' || kind === 'tier',
    });
    const profile = data?.profile;
    const facts =
        moment && moment.kind === kind
            ? moment
            : profile
              ? factsFromProfile(profile)
              : null;
    const topPercent = useTopPercent(kind === 'tier' ? profile : undefined);
    const achievement = useAchievementUnlock(kind === 'achievement');
    const { enabled: shareOn } = useFeature('shareCards');

    return {
        content: kind
            ? buildUnlockContent(kind, facts, achievement, topPercent)
            : null,
        shareOn,
    };
}
