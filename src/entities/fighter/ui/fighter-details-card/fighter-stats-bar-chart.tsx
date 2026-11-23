import { View } from 'react-native';

import { pluralize } from '@/entities/fighter/lib/pluralize';

import { Text } from '@/shared/ui/text';

import {
    buildRoundSegments,
    getSegmentOpacity,
    type RoundSegment,
} from '../../lib/build-round-segments';
import type { FightingStatsResponse } from '../../types/fighting-record-details-response.type';

interface FighterStatsBarChartProps {
    stats: FightingStatsResponse;
    total: number;
    type: 'wins' | 'losses';
}

interface StatBarProps {
    label: string;
    value: number;
    total: number;
    segments?: RoundSegment[];
    summary: string;
    type: 'wins' | 'losses';
}

function StatBar({
    label,
    value,
    total,
    segments = [],
    summary,
    type,
}: StatBarProps) {
    const percentage = total > 0 ? Math.round((value / total) * 100) : 0;
    const barWidth = total > 0 ? (value / total) * 100 : 0;
    const accessibilityLabel =
        segments.length > 0
            ? segments.map(segment => segment.tooltip).join(', ')
            : summary;

    return (
        <View className="flex-col gap-1.5">
            <Text className="text-secondary text-xs font-bold uppercase">
                {label}
            </Text>

            <View className="flex-row items-center gap-2.5">
                <View
                    accessible
                    accessibilityLabel={accessibilityLabel}
                    className="bg-surface-3 h-3.5 flex-1 overflow-hidden rounded"
                >
                    <View
                        className="h-full flex-row"
                        style={{ width: `${barWidth}%` }}
                    >
                        {segments.length > 0 ? (
                            segments.map(segment => (
                                <View
                                    key={segment.round ?? 'unknown'}
                                    className="bg-primary h-full"
                                    style={{
                                        flexGrow: segment.count,
                                        opacity: getSegmentOpacity(
                                            segment,
                                            segments,
                                        ),
                                    }}
                                />
                            ))
                        ) : (
                            <View className="bg-primary h-full w-full" />
                        )}
                    </View>
                </View>
                <Text className="text-secondary shrink-0 text-[10px] font-medium">
                    {percentage}% of {type}
                </Text>
            </View>
        </View>
    );
}

/**
 * Horizontal bars for the KO/TKO, submission and decision share of wins or
 * losses. KO/TKO and submission bars split into per-round segments whose
 * opacity fades with the round. Disqualifications and "other" are not drawn
 * (as on the web), so the percentages may sum to less than 100.
 */
export function FighterStatsBarChart({
    stats,
    total,
    type,
}: FighterStatsBarChartProps) {
    return (
        <View className="flex-col gap-2.5">
            <StatBar
                label="KO/TKO"
                value={stats.koTko.total}
                total={total}
                segments={buildRoundSegments(stats.koTko, 'KO/TKO')}
                summary={pluralize(stats.koTko.total, 'KO/TKO')}
                type={type}
            />
            <StatBar
                label="SUBMISSION"
                value={stats.submissions.total}
                total={total}
                segments={buildRoundSegments(stats.submissions, 'Submission')}
                summary={pluralize(stats.submissions.total, 'Submission')}
                type={type}
            />
            <StatBar
                label="DECISION"
                value={stats.decisions.total}
                total={total}
                summary={pluralize(stats.decisions.total, 'Decision')}
                type={type}
            />
        </View>
    );
}
