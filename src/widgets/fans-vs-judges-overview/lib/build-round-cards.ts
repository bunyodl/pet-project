import { type CardRound, formatScore } from '@/features/score-round';

import type { FansVsJudgesRound } from '@/shared/api/mock/fans-vs-judges/fans-vs-judges';

import type { RoundCardModel } from '../types/round-card.type';
import { tagSides } from './tag-sides';

const PLAIN_ROUND = '10-9';

function youTag(round: CardRound | undefined) {
    if (!round) {
        return null;
    }
    const score = formatScore(round.score);
    return {
        card: round.score,
        tag: score === PLAIN_ROUND ? 'You' : `You ${score}`,
    };
}

export function buildRoundCards(
    rounds: readonly FansVsJudgesRound[],
    swingRound: number | null,
    userRounds: readonly CardRound[],
): RoundCardModel[] {
    return rounds.map(({ round, fans, judges, tenEightPercent }) => {
        const you = youTag(userRounds.find(entry => entry.round === round));
        const sides = tagSides(you, judges);
        const swing = round === swingRound;
        const caption = [
            fans.leftPercent === fans.rightPercent ? 'Even split' : null,
            swing ? 'Swing round' : null,
            ...sides.even,
            tenEightPercent > 0 ? `10-8 by ${tenEightPercent}%` : null,
        ]
            .filter(Boolean)
            .join(' · ');

        return {
            round,
            fans,
            leftTags: sides.left,
            rightTags: sides.right,
            caption,
            swing,
        };
    });
}
