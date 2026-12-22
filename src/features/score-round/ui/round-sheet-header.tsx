import { View } from 'react-native';

import { Text } from '@/shared/ui/text';

import { formatCountdown } from '../lib/format-countdown';

const CAPTION =
    'text-micro text-text-muted font-semibold tracking-[0.6px] uppercase';
const TITLE = 'text-[22px] font-bold leading-[1.2]';
const NEXT_ROUND_PILL =
    'bg-loss-bg h-7 items-center justify-center rounded-full px-2.5';
const NEXT_ROUND_TEXT = 'text-micro text-destructive font-bold';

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
        <View className="flex-row items-center justify-between gap-3">
            <View className="flex-1 gap-0.5">
                <Text className={CAPTION}>
                    {`Round ${round} of ${roundCount} · just ended`}
                </Text>
                <Text role="heading" className={TITLE}>
                    {locked ? `Round ${round} Locked` : `Score Round ${round}`}
                </Text>
            </View>
            {nextRoundStartsAt === null ? null : (
                <View className={NEXT_ROUND_PILL}>
                    <Text className={NEXT_ROUND_TEXT}>
                        {`R${round + 1} in ${formatCountdown(nextRoundStartsAt, now)}`}
                    </Text>
                </View>
            )}
        </View>
    );
}
