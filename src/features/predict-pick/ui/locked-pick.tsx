import type { FightPredictionStats, UserEventPrediction } from '@/entities/prediction';

import type { FightDetailsResponse } from '@/shared/types/fight/fight-details-response.type';

import { buildAgreementLine } from '../lib/build-agreement-line';
import { findNextBout } from '../lib/find-next-bout';
import { getFighterShare } from '../lib/get-fighter-share';
import { LockedState } from './locked-state';

interface LockedPickProps {
    pickLine: string;
    winnerId: number | null;
    fight: FightDetailsResponse;
    bouts: FightDetailsResponse[];
    picks: UserEventPrediction[];
    stats: FightPredictionStats | undefined;
    onEdit: () => void;
    onFightChange: (fightId: number) => void;
    onClose: () => void;
}

export function LockedPick({
    pickLine,
    winnerId,
    fight,
    bouts,
    picks,
    stats,
    onEdit,
    onFightChange,
    onClose,
}: LockedPickProps) {
    const next = findNextBout({
        bouts,
        currentFightId: fight.id,
        pickedFightIds: new Set(picks.map(({ fightId }) => fightId)),
    });

    return (
        <LockedState
            pickLine={pickLine}
            agreement={buildAgreementLine(
                winnerId === null ? null : getFighterShare(stats, winnerId),
            )}
            nextLabel={next?.label ?? null}
            onEdit={onEdit}
            onNext={() => next && onFightChange(next.fight.id)}
            onDone={onClose}
        />
    );
}
