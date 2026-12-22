import { formatScore } from '@/features/score-round';

import type {
    CardScore,
    FansVsJudges,
} from '@/shared/api/mock/fans-vs-judges/fans-vs-judges';

import type { ComparisonBox } from '../types/comparison-box.type';
import type { UserFightCard } from '../types/user-fight-card.type';

const EVEN = 'Even';

type BuildComparisonBoxesParams = {
    data: FansVsJudges;
    userCard: UserFightCard | null;
    fighterNames: readonly [string, string];
};

function nameFor(card: CardScore, [left, right]: readonly [string, string]) {
    if (card.left === card.right) return EVEN;
    return card.left > card.right ? left : right;
}

function youBox(
    userCard: UserFightCard | null,
    names: readonly [string, string],
): ComparisonBox {
    const box = { id: 'you', label: 'You', highlighted: true } as const;
    if (userCard === null) {
        return {
            ...box,
            highlighted: false,
            value: null,
            name: "You didn't score this fight",
        };
    }
    if (userCard.kind === 'fight') {
        const name = names[userCard.winner === 'left' ? 0 : 1];
        return { ...box, value: name, name: '' };
    }
    return {
        ...box,
        value: formatScore(userCard.total),
        name: nameFor(userCard.total, names),
    };
}

function judgesBox(
    judges: readonly CardScore[],
    names: readonly [string, string],
): ComparisonBox {
    const left = judges.filter(card => card.left > card.right).length;
    const right = judges.filter(card => card.right > card.left).length;
    const votes = score(left, right);
    return {
        id: 'judges',
        label: 'Judges',
        value: `${Math.max(left, right)} of ${judges.length}`,
        name: nameFor(votes, names),
        highlighted: false,
    };
}

function score(left: number, right: number): CardScore {
    return { left, right };
}

export function buildComparisonBoxes({
    data,
    userCard,
    fighterNames,
}: BuildComparisonBoxesParams): ComparisonBox[] {
    const { leftPercent, rightPercent } = data.total;
    return [
        youBox(userCard, fighterNames),
        {
            id: 'fans',
            label: `Fans · ${data.fanCount.toLocaleString('en-US')}`,
            value: `${Math.max(leftPercent, rightPercent)}%`,
            name: nameFor(score(leftPercent, rightPercent), fighterNames),
            highlighted: false,
        },
        judgesBox(data.judges, fighterNames),
    ];
}
