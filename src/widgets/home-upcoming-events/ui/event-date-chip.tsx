import { View } from 'react-native';

import { Text } from '@/shared/ui/text';

import { CHIP_RADIUS, DAY_TEXT, MONTH_TEXT } from '../config/upcoming-events-config';

interface EventDateChipProps {
    month: string;
    day: number;
}

export function EventDateChip({ month, day }: EventDateChipProps) {
    return (
        <View
            accessible
            aria-label={`${month} ${day}`}
            className={`bg-background -mt-1 -ml-1 items-center px-2.5 py-1.5 ${CHIP_RADIUS}`}
        >
            <Text className={`text-primary font-semibold uppercase ${MONTH_TEXT}`}>{month}</Text>
            <Text className={`font-display text-ink ${DAY_TEXT}`}>
                {String(day).padStart(2, '0')}
            </Text>
        </View>
    );
}
