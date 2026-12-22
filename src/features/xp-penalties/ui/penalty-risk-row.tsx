import { View } from 'react-native';

import type { PredictionTier } from '@/entities/prediction';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

import { formatXpDelta } from '../lib/format-xp';
import { penaltyForTier } from '../lib/penalty-for-tier';

type PenaltyRiskRowProps = {
    tier: PredictionTier;
    underdog: boolean;
    minXp: number;
    maxXp: number;
};

function riskLabel(underdog: boolean, penalty: number): string {
    if (underdog) return 'No risk · underdog';
    return penalty > 0 ? formatXpDelta(-penalty) : 'No risk';
}

export function PenaltyRiskRow({
    tier,
    underdog,
    minXp,
    maxXp,
}: PenaltyRiskRowProps) {
    const penalty = underdog ? 0 : penaltyForTier(tier);
    const safe = penalty === 0;
    const right = `+${String(minXp)} to +${String(maxXp)} XP`;
    const wrong = riskLabel(underdog, penalty);

    return (
        <View
            accessible
            aria-label={`If right: ${right}. If wrong: ${wrong}`}
            className={cn(
                'flex-row items-center justify-between gap-3.5 rounded-lg px-4 py-3.5',
                safe ? 'bg-win-soft' : 'bg-loss-bg',
            )}
        >
            <View className="gap-0.5">
                <Text className="text-caption text-text-muted">If right</Text>
                <Text className="text-body-lg text-win font-bold">{right}</Text>
            </View>
            <View aria-hidden className="bg-border w-px self-stretch" />
            <View className="items-end gap-0.5">
                <Text className="text-caption text-text-muted">If wrong</Text>
                <Text
                    className={cn(
                        'text-body-lg font-bold',
                        safe ? 'text-win' : 'text-loss',
                    )}
                >
                    {wrong}
                </Text>
            </View>
        </View>
    );
}
