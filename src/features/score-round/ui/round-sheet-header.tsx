import { View } from 'react-native';

import { StatusTag } from '@/shared/ui/status-tag';
import { Tag } from '@/shared/ui/tag';
import { Text } from '@/shared/ui/text';

import { formatCountdown } from '../lib/format-countdown';

type RoundSheetHeaderProps = {
    round: number;
    roundCount: number;
    locked: boolean;
    nextRoundStartsAt: number | null;
    now: number;
};

export function RoundSheetHeader({
    round,
    roundCount,
    locked,
    nextRoundStartsAt,
    now,
}: RoundSheetHeaderProps) {
    return (
        <View className="gap-2">
            <View className="flex-row items-center justify-between">
                <Tag label={`Round ${round} of ${roundCount} · just ended`} />
                {nextRoundStartsAt === null ? null : (
                    <StatusTag
                        variant="live"
                        label={`R${round + 1} in ${formatCountdown(nextRoundStartsAt, now)}`}
                    />
                )}
            </View>
            <Text role="heading" className="text-section font-semibold">
                {locked ? `Round ${round} Locked` : `Score Round ${round}`}
            </Text>
        </View>
    );
}
