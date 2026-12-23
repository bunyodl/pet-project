import { FightStats } from '@/widgets/fight-stats';

import { getEventStartTime } from '@/entities/event';

import { parseRoundCount } from '../../lib/parse-round-count';
import type { FightScreenData } from '../../types/fight-screen-data.type';

export function FightStatsSection({ data }: { data: FightScreenData }) {
    const { fight, event, phase, now } = data;

    return (
        <FightStats
            className="mt-6"
            fightId={fight.id}
            roundCount={parseRoundCount(fight.rounds)}
            startsAt={event ? getEventStartTime(event) : null}
            eventFinished={event?.status === 'finished'}
            now={now}
            forcePhase={phase === 'after' ? 'after' : undefined}
        />
    );
}
