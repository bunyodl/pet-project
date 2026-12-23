import { View } from 'react-native';

import type { FansVsJudgesRound } from '@/shared/api/mock/fans-vs-judges/fans-vs-judges';
import { cn } from '@/shared/lib/class-names/cn';
import { FanSplit } from '@/shared/ui/fan-split';
import { Text } from '@/shared/ui/text';

interface LiveRoundCardProps {
    round: FansVsJudgesRound;
    swing: boolean;
}

export function LiveRoundCard({ round, swing }: LiveRoundCardProps) {
    const { live, after } = round;
    const grey = live.drawPercent > 0 || after.drawPercent > 0;
    const title = [
        `Round ${round.round}`,
        swing ? 'Swing round' : null,
        grey ? 'grey: even after deduction' : null,
    ]
        .filter(Boolean)
        .join(' · ');

    return (
        <View
            className={cn(
                'gap-2.5 rounded-lg p-3.5',
                swing ? 'border-gold-border border-2' : 'border-border border',
            )}
        >
            <Text className="text-body-sm font-bold">{title}</Text>
            <FanSplit
                leftPercent={live.leftPercent}
                rightPercent={live.rightPercent}
                drawPercent={live.drawPercent}
                label="Live"
                note={null}
            />
            <FanSplit
                leftPercent={after.leftPercent}
                rightPercent={after.rightPercent}
                drawPercent={after.drawPercent}
                label="After"
                note={null}
            />
        </View>
    );
}
