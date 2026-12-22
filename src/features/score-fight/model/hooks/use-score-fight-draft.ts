import { useState } from 'react';

import type { FighterSide } from '@/shared/api/mock/round-scoring/round-scoring';

import type { RoundPick } from '../../types/score-fight.type';

const NO_PICK: RoundPick = {};

export function useScoreFightDraft(roundCount: number) {
    const [picks, setPicks] = useState<RoundPick[]>(() =>
        Array.from({ length: roundCount }, () => NO_PICK),
    );
    const [round, setRound] = useState(1);
    const [verdict, setVerdict] = useState<FighterSide>();

    function pick(next: RoundPick) {
        setPicks(current =>
            current.map((entry, index) =>
                index === round - 1 ? { ...entry, ...next } : entry,
            ),
        );
    }

    return {
        picks,
        round,
        current: picks[round - 1] ?? NO_PICK,
        verdict,
        pick,
        goTo: setRound,
        setVerdict,
    };
}
