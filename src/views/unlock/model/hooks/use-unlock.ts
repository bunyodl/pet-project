import {
    type UnlockKind,
    useLevelUpWatch,
    useMarkLevelSeen,
    useRecap,
} from '@/features/prediction-recap';

import { useGetUserPredictionProfile } from '@/entities/prediction';

import { useFeature } from '@/shared/hooks/use-feature';
import { useGetCurrentUser } from '@/shared/hooks/use-get-current-user';

import { buildUnlockContent } from '../../lib/build-unlock-content';
import { factsFromProfile } from '../../lib/facts-from-profile';
import { useAchievementUnlock } from './use-achievement-unlock';
import { useTopPercent } from './use-top-percent';

export function useUnlock(kind: UnlockKind | null, eventSlug?: string) {
    const levelMoment = kind === 'level' || kind === 'tier';
    const watch = useLevelUpWatch({ enabled: levelMoment });
    const recap = useRecap(eventSlug ?? '', {
        enabled: levelMoment && Boolean(eventSlug),
    });
    const markLevelSeen = useMarkLevelSeen();
    const { profile, scope, current } = watch;
    const tonightXp = recap.status === 'ready' ? recap.totals.xp : null;
    const facts = profile
        ? factsFromProfile(profile, watch.previous?.tier ?? null, tonightXp)
        : null;
    const topPercent = useTopPercent(kind === 'tier' ? profile : undefined);
    const { achievement, settled: achievementSettled } = useAchievementUnlock(
        kind === 'achievement',
    );
    const user = useGetCurrentUser();
    const profileQuery = useGetUserPredictionProfile({ enabled: levelMoment });
    const levelSettled = !user.isPending && (!user.data || !profileQuery.isPending);
    const { enabled: shareOn } = useFeature('shareCards');

    const content = kind ? buildUnlockContent({ kind, facts, achievement, topPercent }) : null;
    const settled = kind === 'achievement' ? achievementSettled : levelSettled;

    return {
        content,
        empty: content === null && (kind === null || settled),
        shareOn,
        markSeen: () => {
            if (levelMoment && scope && current) {
                void markLevelSeen(scope, current);
            }
        },
    };
}
