import type { FightRules } from '../types/score-fight.type';
import type { NextStep } from './next-step';

interface LockLabelParams {
    step: NextStep;
    rules: FightRules;
    verdictName: string | null;
    totalLabel: string;
    round: number;
}

export function lockLabel({
    step,
    rules,
    verdictName,
    totalLabel,
    round,
}: LockLabelParams): string {
    const fight = rules === 'fight';
    if (step === 'lock') {
        return fight ? `Lock Verdict: ${verdictName}` : `Lock Card: ${totalLabel}`;
    }
    if (step === 'next-round') {
        return `Next: Round ${round + 1}`;
    }
    return fight ? 'Lock Verdict' : 'Lock Card';
}
