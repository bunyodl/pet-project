import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Card } from '@/shared/ui/card';
import { Text } from '@/shared/ui/text';

import { useEventDateParts } from '../model/hooks/use-event-date-parts';

interface EventDateBadgeProps {
    dateStr: string | null | undefined;
    /** Event start time as recorded by the API; omit/null when the start time is TBA. */
    time?: string | null;
    /** Absolute start instant in UTC; with `time`, the badge shows the device's day. */
    startsAt?: string | null;
    className?: string;
}

const PART_TEXT = 'font-semibold text-date-badge-text leading-[1.463]';

export function EventDateBadge({
    dateStr,
    time,
    startsAt,
    className,
}: EventDateBadgeProps) {
    const dateParts = useEventDateParts({
        date: dateStr ?? null,
        time: time ?? null,
        startsAt: startsAt ?? null,
    });

    return (
        <Card
            className={cn(
                'border-date-badge-border size-[60px] gap-0 overflow-hidden rounded-[14px] border-[1.5px] p-0 shadow-none',
                !dateParts && 'opacity-40',
                className,
            )}
        >
            <View className="border-date-badge-border bg-background h-[24px] items-center justify-center border-b-[1.5px]">
                <Text className={cn(PART_TEXT, 'text-[10px]')}>
                    {dateParts ? dateParts.year : ''}
                </Text>
            </View>
            <View className="bg-date-badge-content-bg flex-1 items-center justify-center">
                <Text className={cn(PART_TEXT, 'text-base')}>
                    {dateParts ? dateParts.day : 'N/A'}
                </Text>
                <Text className={cn(PART_TEXT, '-mt-1 text-[10px]')}>
                    {dateParts ? dateParts.month : ''}
                </Text>
            </View>
        </Card>
    );
}
