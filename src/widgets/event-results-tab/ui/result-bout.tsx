import { useRouter } from 'expo-router';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import { routes } from '@/shared/config/routes';
import { getEventFightOutcome } from '@/shared/lib/fight/get-event-fight-outcome';
import type { FightDetailsResponse } from '@/shared/types/fight/fight-details-response.type';
import { ResultRow } from '@/shared/ui/result-row';

import { formatResultMethod } from '../lib/format-result-method';
import { shortenFighterName } from '../lib/shorten-fighter-name';

const FAN_SCORECARDS = 'Fan scorecards →';

type ResultBoutProps = {
    fight: FightDetailsResponse;
    label: string;
    pick?: 'right' | 'wrong';
};

export function ResultBout({ fight, label, pick }: ResultBoutProps) {
    const router = useRouter();
    const outcome = getEventFightOutcome(fight);
    const method = formatResultMethod(fight);
    const fightId = String(fight.id);
    const draw = outcome.resultOutcome !== 'win';
    const scorecards =
        !draw &&
        fight.result === 'Decision' &&
        isFeatureEnabled('fansVsJudges');
    const openFight = isFeatureEnabled('fightScreen')
        ? () => router.push(routes.fight(fightId))
        : undefined;

    const first = draw || outcome.fighter1Outcome === 'won';
    const winner = first ? fight.fighter1Card : fight.fighter2Card;
    const loser = first ? fight.fighter2Card : fight.fighter1Card;

    return (
        <ResultRow
            label={label}
            winnerName={shortenFighterName(winner.fullName)}
            loserName={shortenFighterName(loser.fullName)}
            method={scorecards ? `${method} · ${FAN_SCORECARDS}` : method}
            draw={draw}
            pick={draw ? undefined : pick}
            onPress={
                scorecards
                    ? () => router.push(routes.fansVsJudges(fightId))
                    : openFight
            }
        />
    );
}
