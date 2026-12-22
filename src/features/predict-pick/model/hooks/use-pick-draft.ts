import { useState } from 'react';

import type {
    PredictedMethod,
    UserEventPrediction,
} from '@/entities/prediction';

import type { PickChoice, PickPhase } from '../../types/predict-pick.type';

export function usePickDraft(saved: UserEventPrediction | undefined) {
    const [draft, setDraft] = useState<PickChoice | null>(null);
    const [phase, setPhase] = useState<PickPhase>('auto');
    const savedChoice: PickChoice = {
        winnerId: saved?.predictedWinnerId ?? null,
        method: saved?.predictedMethod ?? null,
    };
    const choice = draft ?? savedChoice;
    const locked =
        phase === 'locked' ||
        (phase === 'auto' && savedChoice.winnerId !== null);

    return {
        choice,
        locked,
        chooseWinner: (winnerId: number) => {
            if (winnerId === choice.winnerId) return;
            setDraft({ winnerId, method: null });
            setPhase('editing');
        },
        chooseMethod: (method: PredictedMethod) =>
            setDraft({ winnerId: choice.winnerId, method }),
        edit: () => setPhase('editing'),
        markLocked: () => setPhase('locked'),
    };
}
