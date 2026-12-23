import type { CardScore } from '@/shared/api/mock/fans-vs-judges/fans-vs-judges';
import type { FighterSide } from '@/shared/api/mock/round-scoring/round-scoring';

export function sideOf({ left, right }: CardScore): FighterSide | 'even' {
    if (left === right) {
        return 'even';
    }
    return left > right ? 'left' : 'right';
}
