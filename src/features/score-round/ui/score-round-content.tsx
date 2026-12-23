import { useState } from 'react';
import { toast } from 'sonner-native';

import type {
    FighterSide,
    Margin,
    RoundScoringState,
} from '@/shared/api/mock/round-scoring/round-scoring';
import { useIsOnline } from '@/shared/hooks/use-is-online';
import { useNow } from '@/shared/hooks/use-now';
import { requireOnline } from '@/shared/lib/offline/require-online';

import { CLOCK_STEP_MS } from '../config/scoring';
import { buildCard } from '../lib/build-card';
import { formatScore } from '../lib/format-score';
import { roundScore } from '../lib/round-score';
import { canEditRound } from '../lib/round-window';
import { useLockRound } from '../model/hooks/use-lock-round';
import { useSavedRounds } from '../model/hooks/use-saved-rounds';
import type { RoundFighter } from '../types/round-score.type';
import { LockCta } from './lock-cta';
import { LockedView } from './locked-view';
import { RoundSheetHeader } from './round-sheet-header';
import { RoundStatsSlot } from './round-stats-slot';
import { ScoringView } from './scoring-view';

interface ScoreRoundContentProps {
    fightId: number;
    round: number;
    roundCount: number;
    fighters: readonly [RoundFighter, RoundFighter];
    state: RoundScoringState;
    scoreBlind: boolean;
    onClose: () => void;
}

export function ScoreRoundContent({
    fightId,
    round,
    roundCount,
    fighters,
    state,
    scoreBlind,
    onClose,
}: ScoreRoundContentProps) {
    const now = useNow(CLOCK_STEP_MS);
    const online = useIsOnline();
    const saved = useSavedRounds(fightId);
    const previous = saved.find(entry => entry.round === round);
    const [winner, setWinner] = useState<FighterSide | undefined>(previous?.winner);
    const [margin, setMargin] = useState<Margin | undefined>(previous?.margin);
    const [locked, setLocked] = useState(false);
    const lockRound = useLockRound(fightId, state);

    const { endedRounds, nextRoundStartsAt } = state;
    const editable = canEditRound(round, {
        endedRounds,
        nextRoundStartsAt,
        now,
    });
    const card = buildCard(saved, state.deductions);
    const scored = card.rounds.find(entry => entry.round === round);
    const ready = winner !== undefined && margin !== undefined;
    const label = ready
        ? `Lock Round ${round}: ${fighters[winner === 'left' ? 0 : 1].name} ${formatScore(roundScore(winner, margin))}`
        : `Lock Round ${round}`;

    function lock() {
        if (!ready || !requireOnline()) {
            return;
        }
        lockRound.mutate(
            { round, winner, margin },
            {
                onSuccess: () => setLocked(true),
                onError: error =>
                    toast.error(
                        error.message === `Round ${round} is locked.`
                            ? 'This round is locked.'
                            : 'Could not lock the round. Please try again.',
                    ),
            },
        );
    }

    return (
        <>
            <RoundSheetHeader
                round={round}
                roundCount={roundCount}
                locked={locked && scored !== undefined}
                nextRoundStartsAt={nextRoundStartsAt}
                now={now}
            />
            {locked && scored ? (
                <LockedView
                    fighters={fighters}
                    scored={scored}
                    total={card.total}
                    scoredRounds={card.rounds.length}
                    fans={state.fans.find(entry => entry.round === round)}
                    editable={editable}
                    onChange={() => setLocked(false)}
                    onBack={onClose}
                />
            ) : (
                <>
                    <ScoringView
                        fighters={fighters}
                        winner={winner}
                        margin={margin}
                        onWinner={setWinner}
                        onMargin={setMargin}
                    />
                    <RoundStatsSlot
                        fightId={fightId}
                        round={round}
                        roundCount={roundCount}
                        phase={state.phase}
                        scoreBlind={scoreBlind}
                    />
                    <LockCta
                        label={label}
                        ready={ready}
                        editable={editable}
                        online={online}
                        loading={lockRound.isPending}
                        onLock={lock}
                    />
                </>
            )}
        </>
    );
}
