import { View } from 'react-native';

import {
    type FightRules,
    ScoreFightSheet,
    useAfterFightCard,
    useAfterFightJudging,
} from '@/features/score-fight';
import { useSavedRounds, useScoreRound } from '@/features/score-round';

import type { RefereeDeduction } from '@/shared/api/mock/round-scoring/round-scoring';
import { Button } from '@/shared/ui/button';

import { makeScoreDraft } from '../lib/make-score-draft';
import type { AfterCard } from '../types/after-card.type';
import type { FightScorecardProps } from '../types/fight-scorecard-props.type';
import { AfterCardSection } from './after-card-section';

const NO_DEDUCTIONS: RefereeDeduction[] = [];

type ScorecardAfterProps = FightScorecardProps & {
    rules: FightRules;
    roundCount: number;
};

export function ScorecardAfter({
    fightId,
    rules,
    roundCount,
    fighters,
    result,
    className,
    onScoreRound,
}: ScorecardAfterProps) {
    const live = useSavedRounds(fightId);
    const locked = useAfterFightCard(fightId);
    const judging = useAfterFightJudging({
        fightId,
        roundCount,
        winner: result?.winner ?? null,
    });
    const { target, close } = useScoreRound();
    const deductions = judging.data?.deductions ?? NO_DEDUCTIONS;
    const forThisFight = target !== null && target.fightId === fightId;
    const after: AfterCard | null =
        live.length > 0
            ? { scoredLive: true, card: { kind: 'rounds', rounds: live } }
            : locked
              ? { scoredLive: false, card: locked }
              : null;

    return (
        <View className={className}>
            {after ? (
                <AfterCardSection
                    after={after}
                    fighters={fighters}
                    roundCount={roundCount}
                    deductions={deductions}
                    judging={judging.data}
                    decision={result?.decision ?? null}
                />
            ) : (
                <Button onPress={() => onScoreRound(1)}>
                    Score This Fight
                </Button>
            )}
            <ScoreFightSheet
                open={forThisFight && target.isOpen}
                sessionKey={target?.version ?? 0}
                fightId={fightId}
                rules={rules}
                roundCount={roundCount}
                fighters={fighters}
                scoreDraft={makeScoreDraft(deductions, fighters)}
                onClose={close}
            />
        </View>
    );
}
