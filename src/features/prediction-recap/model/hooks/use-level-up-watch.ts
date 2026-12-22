import { useQuery } from '@tanstack/react-query';

import { useGetUserPredictionProfile } from '@/entities/prediction';

import { useGetCurrentUser } from '@/shared/hooks/use-get-current-user';

import { predictionRecapKeys } from '../query-keys';
import { type LevelCheckContext, runLevelCheck } from '../run-level-check';

interface LevelUpWatchOptions extends LevelCheckContext {
    enabled: boolean;
}

export function useLevelUpWatch({ enabled, ...context }: LevelUpWatchOptions) {
    const { data: user } = useGetCurrentUser();
    const { data } = useGetUserPredictionProfile();
    const profile = data?.profile;
    const scope = user ? String(user.id) : '';

    useQuery({
        queryKey: predictionRecapKeys.levelCheck(
            scope,
            profile ? { level: profile.level, tier: profile.tier } : null,
        ),
        queryFn: () =>
            profile ? runLevelCheck(scope, profile, context) : 'none',
        enabled: enabled && scope !== '' && profile !== undefined,
        staleTime: Number.POSITIVE_INFINITY,
        retry: false,
        networkMode: 'always',
        meta: { persist: false },
    });

    return profile;
}
