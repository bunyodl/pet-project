import {
    type UnlockKind,
    useLevelUpWatch,
    useMarkLevelSeen,
    useRecap,
} from '@/features/prediction-recap';

import { useFeature } from '@/shared/hooks/use-feature';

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
    const achievement = useAchievementUnlock(kind === 'achievement');
    const { enabled: shareOn } = useFeature('shareCards');

    return {
        content: kind
            ? buildUnlockContent(kind, facts, achievement, topPercent)
            : null,
        shareOn,
        markSeen: () => {
            if (levelMoment && scope && current) {
                void markLevelSeen(scope, current);
            }
        },
    };
}
