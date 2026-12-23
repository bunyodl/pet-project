import { View } from 'react-native';

import type { RoundFighter } from '@/features/score-round';

import type { RoundScoringState, SavedRound } from '@/shared/api/mock/round-scoring/round-scoring';
import type { FocusTarget } from '@/shared/ui/overlay-layer';
import { ScoreRow } from '@/shared/ui/score-row';
import { Tag } from '@/shared/ui/tag';
import { Text } from '@/shared/ui/text';

import { ROUND_MAX } from '../config/scorecard-config';
import { buildScorecardRows } from '../lib/build-scorecard-rows';
import { LockedRoundRow } from './locked-round-row';
import { OpenRoundRow } from './open-round-row';
import { ScorecardLegend } from './scorecard-legend';
import { ScoredRoundRow } from './scored-round-row';

interface ScorecardLiveProps {
    fighters: readonly [RoundFighter, RoundFighter];
    roundCount: number;
    state: RoundScoringState;
    saved: readonly SavedRound[];
    now: number;
    onScoreRound: (round: number, opener: FocusTarget) => void;
}

export function ScorecardLive({
    fighters,
    roundCount,
    state,
    saved,
    now,
    onScoreRound,
}: ScorecardLiveProps) {
    const { rows, total, scoredRounds } = buildScorecardRows({
        roundCount,
        state,
        saved,
        fighters,
        now,
    });

    return (
        <View className="gap-3">
            <View className="flex-row items-center justify-between">
                <Text role="heading" className="text-card-title font-semibold">
                    Your Scorecard
                </Text>
                <Tag variant="live" label="Scoring live" />
            </View>
            <ScorecardLegend fighters={fighters} />
            {rows.map(row => {
                if (row.kind === 'locked') {
                    return (
                        <LockedRoundRow key={row.round} round={row.round} caption={row.caption} />
                    );
                }
                if (row.kind === 'open') {
                    return (
                        <OpenRoundRow
                            key={row.round}
                            round={row.round}
                            onScore={opener => onScoreRound(row.round, opener)}
                        />
                    );
                }
                return (
                    <ScoredRoundRow
                        key={row.round}
                        round={row.round}
                        score={row.score}
                        editable={row.editable}
                        note={row.note}
                        onChange={opener => onScoreRound(row.round, opener)}
                    />
                );
            })}
            {scoredRounds > 0 ? (
                <ScoreRow
                    leftScore={total.left}
                    rightScore={total.right}
                    max={ROUND_MAX * scoredRounds}
                    label="Total"
                    className="bg-surface-subtle"
                />
            ) : null}
        </View>
    );
}
