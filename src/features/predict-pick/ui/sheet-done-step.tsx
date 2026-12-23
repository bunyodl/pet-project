import type { FightPredictionStats, UserEventPrediction } from '@/entities/prediction';

import type { FightDetailsResponse } from '@/shared/types/fight/fight-details-response.type';

import { findNextBout } from '../lib/find-next-bout';
import { PickDoneStep } from './pick-done-step';

interface SheetDoneStepProps {
    fight: FightDetailsResponse;
    bouts: FightDetailsResponse[];
    picks: UserEventPrediction[];
    stats: FightPredictionStats | undefined;
    winnerId: number;
    firstPick: boolean;
    onFightChange: (fightId: number) => void;
    onClose: () => void;
}

export function SheetDoneStep({
    fight,
    bouts,
    picks,
    stats,
    winnerId,
    firstPick,
    onFightChange,
    onClose,
}: SheetDoneStepProps) {
    const next = findNextBout({
        bouts,
        currentFightId: fight.id,
        pickedFightIds: new Set([fight.id, ...picks.map(({ fightId }) => fightId)]),
    });

    return (
        <PickDoneStep
            fight={fight}
            stats={stats}
            winnerId={winnerId}
            firstPick={firstPick}
            hasNext={next !== null}
            onNext={() => next && onFightChange(next.fight.id)}
            onDone={onClose}
        />
    );
}
