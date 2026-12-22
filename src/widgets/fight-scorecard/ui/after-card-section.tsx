import { View } from 'react-native';

import { VerdictRow } from '@/features/score-fight';
import { buildCard, type RoundFighter } from '@/features/score-round';

import type {
    AfterFightJudging,
    RefereeDeduction,
} from '@/shared/api/mock/round-scoring/round-scoring';
import { Tag } from '@/shared/ui/tag';
import { Text } from '@/shared/ui/text';

import { buildComparisonLine } from '../lib/build-comparison-line';
import type { AfterCard } from '../types/after-card.type';
import { AfterRoundRows } from './after-round-rows';
import { ScorecardLegend } from './scorecard-legend';

type AfterCardSectionProps = {
    after: AfterCard;
    fighters: readonly [RoundFighter, RoundFighter];
    roundCount: number;
    deductions: RefereeDeduction[];
    judging: AfterFightJudging | undefined;
    decision: string | null;
};

export function AfterCardSection({
    after: { scoredLive, card },
    fighters,
    roundCount,
    deductions,
    judging,
    decision,
}: AfterCardSectionProps) {
    const rounds = card.kind === 'rounds' ? card.rounds : [];
    const { total } = buildCard(rounds, deductions);

    return (
        <View className="gap-3">
            <View className="flex-row items-center justify-between gap-3">
                <Text role="heading" className="text-card-title font-semibold">
                    Your Scorecard
                </Text>
                <Tag
                    variant="blue"
                    label={scoredLive ? 'Scored live' : 'After the decision'}
                />
            </View>
            <ScorecardLegend fighters={fighters} />
            {card.kind === 'fight' ? (
                <VerdictRow fighters={fighters} winner={card.winner} />
            ) : (
                <AfterRoundRows
                    fighters={fighters}
                    roundCount={roundCount}
                    rounds={card.rounds}
                    deductions={deductions}
                />
            )}
            {judging ? (
                <Text className="text-body-sm text-text-secondary">
                    {buildComparisonLine({ card, total, judging })}
                </Text>
            ) : null}
            {decision ? (
                <Text className="text-caption text-text-muted">{decision}</Text>
            ) : null}
        </View>
    );
}
