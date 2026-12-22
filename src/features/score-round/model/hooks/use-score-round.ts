import { useSyncExternalStore } from 'react';

import {
    closeScoreRound,
    getScoreRoundTarget,
    openScoreRound,
    subscribeScoreRoundTarget,
} from '../score-round-target';

export function useScoreRound() {
    const target = useSyncExternalStore(
        subscribeScoreRoundTarget,
        getScoreRoundTarget,
        getScoreRoundTarget,
    );

    return { target, open: openScoreRound, close: closeScoreRound };
}
