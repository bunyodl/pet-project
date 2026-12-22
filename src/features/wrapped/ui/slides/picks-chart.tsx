import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

import { WrappedEntrance } from '../wrapped-entrance';

const MONTH_LETTERS = [
    'J',
    'F',
    'M',
    'A',
    'M',
    'J',
    'J',
    'A',
    'S',
    'O',
    'N',
    'D',
];
const BAR_DELAYS = [1.2, 1.2, 1.5, 1.5, 1.8, 1.8, 2.2, 2.2, 2.6, 2.6, 2.6, 2.6];
const LAST_DELAY = 2.6;

type PicksChartProps = {
    caption: string;
    picksPerMonth: number[];
};

export function PicksChart({ caption, picksPerMonth }: PicksChartProps) {
    const most = Math.max(...picksPerMonth);
    const busiest = picksPerMonth.indexOf(most);

    return (
        <View className="gap-2">
            <Text className="text-caption text-on-dark-muted">{caption}</Text>
            <View className="h-[110px] flex-row gap-1.5">
                {MONTH_LETTERS.map((letter, month) => (
                    <WrappedEntrance
                        key={`${letter}-${String(month)}`}
                        kind="growy"
                        delay={BAR_DELAYS[month] ?? LAST_DELAY}
                        className="flex-1 justify-end"
                    >
                        <View
                            className={cn(
                                'rounded-t-xs',
                                month === busiest
                                    ? 'bg-on-dark'
                                    : 'bg-on-dark/45',
                            )}
                            style={{
                                height: `${((picksPerMonth[month] ?? 0) / most) * 100}%`,
                            }}
                        />
                    </WrappedEntrance>
                ))}
            </View>
            <View className="flex-row gap-1.5">
                {MONTH_LETTERS.map((letter, month) => (
                    <Text
                        key={`${letter}-${String(month)}`}
                        className="text-tab-label text-on-dark/60 flex-1 text-center"
                    >
                        {letter}
                    </Text>
                ))}
            </View>
        </View>
    );
}
