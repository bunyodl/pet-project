import { type Scorecard, useAfterFightJudging } from '@/features/score-fight';

import { useGetEventFight } from '@/entities/event';

import { boutTitle, initialsOf, lastName } from '../../lib/pick-names';
import { scorecardBanner, scorecardMeta } from '../../lib/scorecard-banner';
import type { PickRowData } from '../../types/pick-row.type';

function sideOf(winnerId: number | null, leftId: number, rightId: number) {
    if (winnerId === leftId) return 'left';
    return winnerId === rightId ? 'right' : null;
}

export function useScorecardRow(
    card: Scorecard,
    eventName: string | null,
): PickRowData | null {
    const { data } = useGetEventFight(card.fightId);
    const fight = data?.fight;
    const rounds = 'rounds' in card ? card.rounds.length : 0;
    const judging = useAfterFightJudging({
        fightId: card.fightId,
        roundCount: Number.parseInt(fight?.rounds ?? '', 10) || rounds,
        winner: fight
            ? sideOf(fight.winnerId, fight.fighter1.id, fight.fighter2.id)
            : null,
    });

    if (!fight) return null;

    const finished = fight.result !== null;
    const picked =
        'winner' in card && card.winner === 'right'
            ? fight.fighter2
            : fight.fighter1;

    return {
        key: `card-${String(card.fightId)}`,
        fightId: card.fightId,
        initials: initialsOf(fight.fighter1.fullName),
        imageUri: fight.fighter1.profilePicURI,
        title: boutTitle(fight.fighter1.fullName, fight.fighter2.fullName),
        meta: scorecardMeta(card, finished, eventName),
        banner: scorecardBanner({
            card,
            finished,
            pickedName: lastName(picked.fullName),
            fanMatchPercent: finished
                ? judging.data?.fanMatchPercent
                : undefined,
        }),
    };
}
