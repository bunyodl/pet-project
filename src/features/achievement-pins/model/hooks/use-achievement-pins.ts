import { useQuery, useQueryClient } from '@tanstack/react-query';

import {
    readAchievementPins,
    writeAchievementPins,
} from '@/shared/api/mock/achievements/achievement-pins-store';
import { TROPHY_CASE_SIZE } from '@/shared/api/mock/achievements/select-trophy-case';
import { getFeatureSource } from '@/shared/config/feature-flags/get-feature-source';
import { useGetCurrentUser } from '@/shared/hooks/use-get-current-user';

import { achievementPinsKeys } from '../query-keys';

const DEVICE_SCOPE = 'device';
const NO_PINS: string[] = [];

export function useAchievementPins() {
    const queryClient = useQueryClient();
    const { data: user } = useGetCurrentUser();
    const scope = user?.id ?? DEVICE_SCOPE;
    const queryKey = achievementPinsKeys.scope(scope);

    const { data } = useQuery({
        queryKey,
        queryFn: () => readAchievementPins(scope),
        enabled: getFeatureSource('achievements') === 'mock',
        placeholderData: NO_PINS,
        staleTime: Number.POSITIVE_INFINITY,
        networkMode: 'always',
        meta: { persist: false },
    });
    const pins = data ?? NO_PINS;

    function save(next: string[]) {
        queryClient.setQueryData(queryKey, next);
        void writeAchievementPins(scope, next);
    }

    return {
        pins,
        isFull: pins.length >= TROPHY_CASE_SIZE,
        pin: (id: string) => save([...pins, id]),
        unpin: (id: string) => save(pins.filter(pinned => pinned !== id)),
        replace: (oldId: string, newId: string) =>
            save(pins.map(pinned => (pinned === oldId ? newId : pinned))),
    };
}
