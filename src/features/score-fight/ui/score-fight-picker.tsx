import type { useScoreFightDraft } from '../model/hooks/use-score-fight-draft';
import type { ScoredDraft } from '../types/score-draft.type';
import type { FightRules, ScoreFightFighter } from '../types/score-fight.type';
import { FighterChoice } from './fighter-choice';
import { RoundStep } from './round-step';
import { RoundStepper } from './round-stepper';

interface ScoreFightPickerProps {
    rules: FightRules;
    roundCount: number;
    fighters: readonly [ScoreFightFighter, ScoreFightFighter];
    draft: ReturnType<typeof useScoreFightDraft>;
    scored: ScoredDraft;
}

export function ScoreFightPicker({
    rules,
    roundCount,
    fighters,
    draft,
    scored,
}: ScoreFightPickerProps) {
    if (rules === 'fight') {
        return (
            <FighterChoice
                question="Who won the fight?"
                fighters={fighters}
                winner={draft.verdict}
                onChange={draft.setVerdict}
            />
        );
    }
    return (
        <>
            <RoundStepper
                round={draft.round}
                roundCount={roundCount}
                scoredRounds={scored.rounds.length}
                totalLabel={scored.totalLabel}
                onGoTo={draft.goTo}
            />
            <RoundStep
                fighters={fighters}
                pick={draft.current}
                note={scored.rounds.find(entry => entry.round === draft.round)?.note ?? null}
                onPick={draft.pick}
            />
        </>
    );
}
