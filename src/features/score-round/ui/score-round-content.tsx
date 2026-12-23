import { useIsOnline } from '@/shared/hooks/use-is-online';
import { useNow } from '@/shared/hooks/use-now';

import { CLOCK_STEP_MS } from '../config/scoring';
import { canEditRound } from '../lib/round-window';
import { useLockRoundAction } from '../model/hooks/use-lock-round-action';
import { useRoundDraft } from '../model/hooks/use-round-draft';
import type { ScoreRoundContentProps } from '../types/score-round-content.type';
import { ScoreRoundView } from './score-round-view';

export function ScoreRoundContent(props: ScoreRoundContentProps) {
    const { fightId, round, state } = props;
    const now = useNow(CLOCK_STEP_MS);
    const online = useIsOnline();
    const draft = useRoundDraft({ fightId, round, deductions: state.deductions });
    const lockRound = useLockRoundAction(fightId, state);
    const editable = canEditRound(round, {
        endedRounds: state.endedRounds,
        nextRoundStartsAt: state.nextRoundStartsAt,
        now,
    });

    return <ScoreRoundView {...props} session={{ now, online, editable, draft, lockRound }} />;
}
