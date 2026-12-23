import { useGetEventPredictionStats, useGetUserEventPredictions } from '@/entities/prediction';

import { useFeature } from '@/shared/hooks/use-feature';
import { useNow } from '@/shared/hooks/use-now';

import { getFightPhase } from '../../lib/get-fight-phase';
import { toStatsStatus } from '../../lib/to-stats-status';
import type { FightRecord } from '../../types/fight-record.type';
import type { FightScreenData } from '../../types/fight-screen-data.type';
import { useFightEvent } from './use-fight-event';
import { useFighterAges } from './use-fighter-ages';

const CLOCK_STEP_MS = 60_000;

export function useFightScreenData(fight: FightRecord) {
    const now = useNow(CLOCK_STEP_MS);
    const { enabled: predictionsOn } = useFeature('predictions');
    const lookup = useFightEvent(fight);
    const { event } = lookup;
    const eventSlug = event?.slug ?? '';
    const phase = getFightPhase({ fight, event, now });
    const ages = useFighterAges(fight, now);
    const stats = useGetEventPredictionStats({
        eventSlug,
        enabled: predictionsOn && eventSlug !== '',
    });
    const picks = useGetUserEventPredictions(eventSlug, predictionsOn || phase === 'after');

    const statsStatus = toStatsStatus({
        isError: stats.isError,
        hasData: Boolean(stats.data),
        hasEvent: Boolean(event),
        lookupStatus: lookup.status,
    });

    const data: FightScreenData = {
        fight,
        event,
        phase,
        now,
        ages,
        stats: {
            summary: stats.data?.fights.find(({ fightId }) => fightId === fight.id),
            status: statsStatus,
            retry: () => {
                if (event) {
                    void stats.refetch();
                } else {
                    lookup.retry();
                }
            },
        },
        userPick: picks.data?.predictions.find(({ fightId }) => fightId === fight.id),
    };

    return {
        data,
        refetchStats: () => (eventSlug ? stats.refetch() : Promise.resolve()),
    };
}
