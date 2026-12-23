import type { ScoreRoundContentProps, ScoreRoundSession } from '../types/score-round-content.type';
import { LockedView } from './locked-view';
import { RoundScoringPanel } from './round-scoring-panel';
import { RoundSheetHeader } from './round-sheet-header';

interface ScoreRoundViewProps extends ScoreRoundContentProps {
    session: ScoreRoundSession;
}

export function ScoreRoundView(props: ScoreRoundViewProps) {
    const { round, state, session } = props;
    const { card, scored, locked } = session.draft;

    return (
        <>
            <RoundSheetHeader
                round={round}
                roundCount={props.roundCount}
                locked={locked && scored !== undefined}
                nextRoundStartsAt={state.nextRoundStartsAt}
                now={session.now}
            />
            {locked && scored ? (
                <LockedView
                    fighters={props.fighters}
                    scored={scored}
                    total={card.total}
                    scoredRounds={card.rounds.length}
                    fans={state.fans.find(entry => entry.round === round)}
                    editable={session.editable}
                    onChange={() => session.draft.setLocked(false)}
                    onBack={props.onClose}
                />
            ) : (
                <RoundScoringPanel {...props} />
            )}
        </>
    );
}
