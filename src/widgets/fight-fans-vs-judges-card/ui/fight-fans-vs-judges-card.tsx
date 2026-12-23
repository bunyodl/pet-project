import { View } from 'react-native';

import type { FighterSide } from '@/shared/api/mock/round-scoring/round-scoring';
import { useFeature } from '@/shared/hooks/use-feature';
import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

import { FansVsJudgesCardBody } from './fans-vs-judges-card-body';

interface FightFansVsJudgesCardProps {
    fightId: number;
    result: string | null;
    winner: FighterSide | null;
    roundCount: number | null;
    fighterNames: readonly [string, string];
    className?: string;
}

export function FightFansVsJudgesCard({
    fightId,
    result,
    winner,
    roundCount,
    fighterNames,
    className,
}: FightFansVsJudgesCardProps) {
    const { enabled } = useFeature('fansVsJudges');

    if (!enabled || result !== 'Decision' || winner === null) {
        return null;
    }
    if (roundCount === null) {
        return null;
    }

    return (
        <View className={cn('gap-3', className)}>
            <Text role="heading" className="text-card-title font-semibold">
                Fans vs. Judges
            </Text>
            <FansVsJudgesCardBody
                request={{ fightId, roundCount, winner }}
                fighterNames={fighterNames}
            />
        </View>
    );
}
