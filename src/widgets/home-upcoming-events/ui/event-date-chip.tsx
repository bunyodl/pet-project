import { View } from 'react-native';

import { Text } from '@/shared/ui/text';

type EventDateChipProps = {
    month: string;
    day: number;
};

export function EventDateChip({ month, day }: EventDateChipProps) {
    return (
        <View
            accessible
            aria-label={`${month} ${day}`}
            className="bg-background -mt-1 -ml-1 items-center rounded-[10px] px-2.5 py-1.5"
        >
            <Text className="text-primary text-[11px] leading-[1.1] font-semibold uppercase">
                {month}
            </Text>
            <Text className="font-display text-ink text-[18px] leading-[1.1]">
                {String(day).padStart(2, '0')}
            </Text>
        </View>
    );
}
