import { View } from 'react-native';

import { Text } from '@/shared/ui/text';

type EventDateChipProps = {
    month: string;
    day: number;
};

const CHIP_RADIUS = 'rounded-[10px]';
const MONTH_TEXT = 'text-[11px] leading-[1.1]';
const DAY_TEXT = 'text-[18px] leading-[1.1]';

export function EventDateChip({ month, day }: EventDateChipProps) {
    return (
        <View
            accessible
            aria-label={`${month} ${day}`}
            className={`bg-background -mt-1 -ml-1 items-center px-2.5 py-1.5 ${CHIP_RADIUS}`}
        >
            <Text
                className={`text-primary font-semibold uppercase ${MONTH_TEXT}`}
            >
                {month}
            </Text>
            <Text className={`font-display text-ink ${DAY_TEXT}`}>
                {String(day).padStart(2, '0')}
            </Text>
        </View>
    );
}
