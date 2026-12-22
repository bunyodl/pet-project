import { View } from 'react-native';

import { FIXED_BOX_FONT_SIZE_MULTIPLIER } from '@/shared/config/accessibility';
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

const SIZE_CLASS = { xl: 'size-21', lg: 'size-16', sm: 'size-12' } as const;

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
    size: 'xl' | 'lg' | 'sm';
    className?: string;
};

function DateTile({ month, day, size, className }: DateTileProps) {
    return (
        <View
            accessible
            aria-label={readDate(month, day)}
            className={cn(
                'bg-navy greyball-border shrink-0 items-center justify-center rounded-none',
                SIZE_CLASS[size],
                className,
            )}
        >
            {size !== 'sm' ? (
                <>
                    <Text className="text-on-dark-muted text-[11px] leading-[1.1] font-semibold">
                        {month}
                    </Text>
                    <Text
                        className={cn(
                            'text-on-dark font-display leading-[1.1]',
                            size === 'xl' ? 'text-number-split' : 'text-[22px]',
                        )}
                    >
                        {day}
                    </Text>
                </>
            ) : (
                <Text
                    numberOfLines={1}
                    maxFontSizeMultiplier={FIXED_BOX_FONT_SIZE_MULTIPLIER}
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
