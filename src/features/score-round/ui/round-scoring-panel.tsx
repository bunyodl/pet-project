import { lockRoundLabel } from '../lib/lock-round-label';
import type { ScoreRoundContentProps, ScoreRoundSession } from '../types/score-round-content.type';
import { LockCta } from './lock-cta';
import { RoundStatsSlot } from './round-stats-slot';
import { ScoringView } from './scoring-view';

interface RoundScoringPanelProps extends ScoreRoundContentProps {
    session: ScoreRoundSession;
}

export function RoundScoringPanel({ session, ...props }: RoundScoringPanelProps) {
    const { round, fighters } = props;
    const { draft } = session;
    const { winner, margin } = draft;

    return (
        <>
            <ScoringView
                fighters={fighters}
                winner={winner}
                margin={margin}
                onWinner={draft.setWinner}
                onMargin={draft.setMargin}
            />
            <RoundStatsSlot
                fightId={props.fightId}
                round={round}
                roundCount={props.roundCount}
                phase={props.state.phase}
                scoreBlind={props.scoreBlind}
            />
            <LockCta
                label={lockRoundLabel({ round, fighters, winner, margin })}
                ready={winner !== undefined && margin !== undefined}
                editable={session.editable}
                online={session.online}
                loading={session.lockRound.isPending}
                onLock={() =>
                    session.lockRound.lock({ round, winner, margin }, () => draft.setLocked(true))
                }
            />
        </>
    );
}
