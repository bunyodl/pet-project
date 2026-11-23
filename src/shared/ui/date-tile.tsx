import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

const MONTH_NAMES = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
];

function readDate(month: string, day: string) {
    const prefix = month.slice(0, 3).toLowerCase();
    const name = MONTH_NAMES.find(
        candidate => candidate.slice(0, 3).toLowerCase() === prefix,
    );
    return `${name ?? month} ${Number(day) || day}`;
}

type DateTileProps = {
    month: string;
    day: string;
    size: 'lg' | 'sm';
    className?: string;
};

function DateTile({ month, day, size, className }: DateTileProps) {
    return (
        <View
            accessible
            aria-label={readDate(month, day)}
            className={cn(
                'bg-navy greyball-border shrink-0 items-center justify-center rounded-none',
                size === 'lg' ? 'size-16' : 'size-12',
                className,
            )}
        >
            {size === 'lg' ? (
                <>
                    <Text className="text-on-dark-muted text-[11px] leading-[1.1] font-semibold">
                        {month}
                    </Text>
                    <Text className="text-on-dark font-display text-[22px] leading-[1.1]">
                        {day}
                    </Text>
                </>
            ) : (
                <Text
                    numberOfLines={1}
                    className="text-on-dark text-micro text-center leading-[1.1] font-bold"
                >
                    {`${month} ${day}`}
                </Text>
            )}
        </View>
    );
}

export type { DateTileProps };
export { DateTile };
