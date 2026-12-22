import { formatScore, type RoundScore } from '@/features/score-round';

import type { FansVsJudges } from '@/shared/api/mock/fans-vs-judges/fans-vs-judges';

import type { FinalCardModel } from '../types/round-card.type';
import { sideOf } from './side-of';
import { tagSides } from './tag-sides';

type BuildFinalCardParams = {
    data: FansVsJudges;
    userTotal: RoundScore | null;
    fighterNames: readonly [string, string];
};

function commonCardLine(
    { cards, fanCount }: FansVsJudges,
    [leftName, rightName]: readonly [string, string],
): string {
    const fans = `${fanCount.toLocaleString('en-US')} fans`;
    const top = cards.reduce<FansVsJudges['cards'][number] | null>(
        (best, entry) =>
            best === null || entry.percent > best.percent ? entry : best,
        null,
    );
    if (!top) return fans;
    const side = sideOf(top.card);
    const name =
        side === 'even' ? 'Even' : side === 'left' ? leftName : rightName;
    return `${fans} · most common card ${formatScore(top.card)} ${name} (${top.percent}%)`;
}

export function buildFinalCard({
    data,
    userTotal,
    fighterNames,
}: BuildFinalCardParams): FinalCardModel {
    const you = userTotal
        ? { card: userTotal, tag: `You ${formatScore(userTotal)}` }
        : null;
    const sides = tagSides(you, data.judges);

    return {
        fans: data.total,
        leftTags: sides.left,
        rightTags: sides.right,
        drawLines: [`${data.total.drawPercent}% draw`, ...sides.even],
        note: commonCardLine(data, fighterNames),
    };
}
