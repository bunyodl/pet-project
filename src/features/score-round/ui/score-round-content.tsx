import { useIsOnline } from '@/shared/hooks/use-is-online';
import { useNow } from '@/shared/hooks/use-now';
import { requireOnline } from '@/shared/lib/offline/require-online';
import { showToast } from '@/shared/ui/show-toast';

import { CLOCK_STEP_MS } from '../config/scoring';
import { lockRoundError } from '../lib/lock-round-error';
import { canEditRound } from '../lib/round-window';
import { useLockRound } from '../model/hooks/use-lock-round';
import { useRoundDraft } from '../model/hooks/use-round-draft';
import type { ScoreRoundContentProps } from '../types/score-round-content.type';
import { ScoreRoundView } from './score-round-view';

export function ScoreRoundContent(props: ScoreRoundContentProps) {
    const { fightId, round, state } = props;
    const now = useNow(CLOCK_STEP_MS);
    const online = useIsOnline();
    const draft = useRoundDraft({ fightId, round, deductions: state.deductions });
    const lockRound = useLockRound(fightId, state);
    const editable = canEditRound(round, {
        endedRounds: state.endedRounds,
        nextRoundStartsAt: state.nextRoundStartsAt,
        now,
    });
    const { winner, margin } = draft;

    function lock() {
        if (winner === undefined || margin === undefined || !requireOnline()) {
            return;
        }
        lockRound.mutate(
            { round, winner, margin },
            {
                onSuccess: () => draft.setLocked(true),
                onError: error =>
                    showToast({ message: lockRoundError(error, round), tone: 'loss' }),
            },
        );
    }

    const locking = lockRound.isPending;
    return <ScoreRoundView {...props} session={{ now, online, editable, draft, locking, lock }} />;
}
