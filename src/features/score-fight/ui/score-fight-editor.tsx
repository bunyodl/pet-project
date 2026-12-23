import type { AfterFightCard } from '@/shared/api/mock/round-scoring/round-scoring';

import { lockLabel } from '../lib/lock-label';
import { nextStep } from '../lib/next-step';
import { pickedRounds } from '../lib/picked-rounds';
import { toAfterCard } from '../lib/to-after-card';
import type { useScoreFightDraft } from '../model/hooks/use-score-fight-draft';
import type { ScoreDraft } from '../types/score-draft.type';
import type { FightRules, ScoreFightFighter } from '../types/score-fight.type';
import { LockCardControls } from './lock-card-controls';
import { ScoreFightHeader } from './score-fight-header';
import { ScoreFightPicker } from './score-fight-picker';

interface ScoreFightEditorProps {
    rules: FightRules;
    roundCount: number;
    fighters: readonly [ScoreFightFighter, ScoreFightFighter];
    scoreDraft: ScoreDraft;
    draft: ReturnType<typeof useScoreFightDraft>;
    online: boolean;
    locking: boolean;
    onLock: (card: AfterFightCard | null) => void;
}

export function ScoreFightEditor(props: ScoreFightEditorProps) {
    const { rules, roundCount, fighters, draft } = props;
    const card = toAfterCard({ rules, picks: draft.picks, verdict: draft.verdict });
    const scored = props.scoreDraft(pickedRounds(draft.picks));
    const step = nextStep({
        cardReady: card !== null,
        current: draft.current,
        round: draft.round,
        roundCount,
    });
    const verdictName = draft.verdict ? fighters[draft.verdict === 'left' ? 0 : 1].name : null;

    return (
        <>
            <ScoreFightHeader fighters={fighters} title="Score This Fight" />
            <ScoreFightPicker
                rules={rules}
                roundCount={roundCount}
                fighters={fighters}
                draft={draft}
                scored={scored}
            />
            <LockCardControls
                label={lockLabel({
                    step,
                    rules,
                    verdictName,
                    totalLabel: scored.totalLabel,
                    round: draft.round,
                })}
                step={step}
                online={props.online}
                loading={props.locking}
                onNextRound={() => draft.goTo(draft.round + 1)}
                onLock={() => props.onLock(card)}
            />
        </>
    );
}
