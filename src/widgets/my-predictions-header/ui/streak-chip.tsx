import { Flame } from 'lucide-react-native';
import { View } from 'react-native';

import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

import { StreakFlame } from './streak-flame';

type StreakChipProps = {
    current: number;
    best: number;
};

export function StreakChip({ current, best }: StreakChipProps) {
    return (
        <View className="border-border rounded-pill h-[30px] flex-row items-center gap-1.5 border px-3">
            {current > 0 ? (
                <StreakFlame />
            ) : (
                <Icon
                    as={Flame}
                    className="text-chart-1 size-3.5"
                    strokeWidth={2.2}
                />
            )}
            <Text className="text-caption text-ink font-semibold">
                {`${String(current)} win streak · Best ${String(best)}`}
            </Text>
        </View>
    );
}
