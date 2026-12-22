import { getScoringRules } from '@/features/score-round';

import { useFeature } from '@/shared/hooks/use-feature';

import type { FightScorecardProps } from '../types/fight-scorecard-props.type';
import { ScorecardBody } from './scorecard-body';

export function FightScorecard(props: FightScorecardProps) {
    const { enabled } = useFeature('roundScoringLive');
    const { roundCount, discipline } = props;

    if (!enabled || roundCount === null) return null;
    if (getScoringRules(discipline) !== 'rounds') return null;

    return <ScorecardBody {...props} roundCount={roundCount} />;
}
