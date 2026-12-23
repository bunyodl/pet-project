import { useState } from 'react';

import type { PredictedMethod, UserEventPrediction } from '@/entities/prediction';

import { pickableMethod } from '../../lib/pickable-method';
import type { PickChoice, PickPhase } from '../../types/predict-pick.type';

export function usePickDraft(saved: UserEventPrediction | undefined, initial?: PickChoice) {
    const [draft, setDraft] = useState<PickChoice | null>(initial ?? null);
    const [phase, setPhase] = useState<PickPhase>(initial ? 'editing' : 'auto');
    const savedChoice: PickChoice = {
        winnerId: saved?.predictedWinnerId ?? null,
        method: saved?.predictedMethod ?? null,
    };
    const choice = draft ?? savedChoice;
    const locked = phase === 'locked' || (phase === 'auto' && savedChoice.winnerId !== null);

    return {
        choice,
        locked,
        chooseWinner: (winnerId: number) => {
            if (winnerId === choice.winnerId) {
                return;
            }
            setDraft({ winnerId, method: null });
            setPhase('editing');
        },
        chooseMethod: (method: PredictedMethod) => setDraft({ winnerId: choice.winnerId, method }),
        edit: () => {
            setDraft({ winnerId: choice.winnerId, method: pickableMethod(choice.method) });
            setPhase('editing');
        },
        markLocked: () => setPhase('locked'),
    };
}
