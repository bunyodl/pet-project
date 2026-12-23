import { View } from 'react-native';

import { Text } from '@/shared/ui/text';

import {
    HEADER_CAPTION_CLASS,
    HEADER_TITLE_CLASS,
    NEXT_ROUND_PILL_CLASS,
    NEXT_ROUND_TEXT_CLASS,
} from '../config/round-sheet-header';
import { formatCountdown } from '../lib/format-countdown';

interface RoundSheetHeaderProps {
    round: number;
    roundCount: number;
    locked: boolean;
    nextRoundStartsAt: number | null;
    now: number;
}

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
                <Text
                    className={HEADER_CAPTION_CLASS}
                >{`Round ${round} of ${roundCount} · just ended`}</Text>
                <Text role="heading" className={HEADER_TITLE_CLASS}>
                    {locked ? `Round ${round} Locked` : `Score Round ${round}`}
                </Text>
            </View>
            {nextRoundStartsAt === null ? null : (
                <View className={NEXT_ROUND_PILL_CLASS}>
                    <Text className={NEXT_ROUND_TEXT_CLASS}>
                        {`R${round + 1} in ${formatCountdown(nextRoundStartsAt, now)}`}
                    </Text>
                </View>
            )}
        </View>
    );
}
