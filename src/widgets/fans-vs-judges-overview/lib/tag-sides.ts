import { formatScore } from '@/features/score-round';

import type { CardScore } from '@/shared/api/mock/fans-vs-judges/fans-vs-judges';

import { judgesLabel } from './judges-label';
import { sideOf } from './side-of';

export interface TagSides {
    left: string[];
    right: string[];
    even: string[];
}

export function tagSides(
    you: { card: CardScore; tag: string } | null,
    judges: readonly CardScore[],
): TagSides {
    const sides: TagSides = { left: [], right: [], even: [] };
    if (you) {
        sides[sideOf(you.card)].push(you.tag);
    }
    const left = judges.filter(card => sideOf(card) === 'left');
    const right = judges.filter(card => sideOf(card) === 'right');
    const even = judges.filter(card => sideOf(card) === 'even');
    if (left.length > 0) {
        sides.left.push(judgesLabel(left.length));
    }
    if (right.length > 0) {
        sides.right.push(judgesLabel(right.length));
    }
    if (even[0]) {
        sides.even.push(`${judgesLabel(even.length)} ${formatScore(even[0])}`);
    }
    return sides;
}
