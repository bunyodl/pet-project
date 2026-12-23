import { useGetUserPredictionProfile } from '@/entities/prediction';

import { useGetCurrentUser } from '@/shared/hooks/use-get-current-user';

import { detectLevelUp } from '../../lib/detect-level-up';
import type { LevelSnapshot } from '../../types/level-snapshot.type';
import { useLastSeenLevel } from './use-last-seen-level';

export function useLevelUpWatch({ enabled }: { enabled: boolean }) {
    const { data: user } = useGetCurrentUser();
    const scope = user ? String(user.id) : null;
    const { data } = useGetUserPredictionProfile({ enabled, silentError: true });
    const profile = data?.profile;
    const stored = useLastSeenLevel(enabled ? scope : null);
    const current: LevelSnapshot | null = profile
        ? { level: profile.level, tier: profile.tier }
        : null;
    const loaded = stored.isSuccess && current !== null;

    return {
        scope,
        profile,
        current,
        previous: stored.data ?? null,
        firstRun: loaded && stored.data === null,
        moment: loaded && current ? detectLevelUp(stored.data, current) : 'none',
    } as const;
}
