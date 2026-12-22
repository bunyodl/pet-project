import { getScoringRules } from '@/features/score-round';

import { useFeature } from '@/shared/hooks/use-feature';

import { getAfterScoring } from '../lib/get-after-scoring';
import type { FightScorecardProps } from '../types/fight-scorecard-props.type';
import { ScorecardAfter } from './scorecard-after';
import { ScorecardBody } from './scorecard-body';

export function FightScorecard(props: FightScorecardProps) {
    const { enabled } = useFeature('roundScoringLive');
    const afterFight = useFeature('roundScoringAfterFight');
    const { roundCount, discipline, result, forcePhase } = props;

    if (result || forcePhase === 'after') {
        const rules = getAfterScoring(discipline, roundCount);
        if (!afterFight.enabled || rules === null) return null;
        return (
            <ScorecardAfter
                {...props}
                rules={rules}
                roundCount={roundCount ?? 0}
            />
        );
    }

    if (!enabled || roundCount === null) return null;
    if (getScoringRules(discipline) !== 'rounds') return null;

    return <ScorecardBody {...props} roundCount={roundCount} />;
}
