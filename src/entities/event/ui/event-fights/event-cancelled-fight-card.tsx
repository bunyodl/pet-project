import { useState } from 'react';
import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { TypographyH4, TypographySpan } from '@/shared/ui/typography';

interface EventCancelledFightCardProps {
    fighter1Name: string;
    fighter2Name: string;
    resultLabel?: string | null;
    reason?: string | null;
    className?: string;
}

interface LeftCellProps {
    width: number | undefined;
    onWidth: (width: number) => void;
    align: 'items-start' | 'items-end';
    children: React.ReactNode;
}

// Web's grid column is as wide as its widest text. Uniwind has no grid, so
// both left cells measure their text and take the larger width (+1 px so
// a fractional width never wraps the text).
function LeftCell({ width, onWidth, align, children }: LeftCellProps) {
    return (
        <View className={align} style={{ width }}>
            <View
                className="shrink-0"
                onLayout={e => onWidth(e.nativeEvent.layout.width)}
            >
                {children}
            </View>
        </View>
    );
}

export function EventCancelledFightCard({
    fighter1Name,
    fighter2Name,
    resultLabel = 'Cancelled',
    reason,
    className,
}: EventCancelledFightCardProps) {
    const [leftWidth, setLeftWidth] = useState<number>();
    const onWidth = (width: number) =>
        setLeftWidth(current => Math.max(current ?? 0, Math.ceil(width) + 1));

    return (
        <View className={cn('bg-surface-2 gap-y-1 px-4 py-2.5', className)}>
            <View className="flex-row items-center gap-x-3">
                <LeftCell
                    width={leftWidth}
                    onWidth={onWidth}
                    align="items-start"
                >
                    {resultLabel ? (
                        <TypographyH4 className="text-cancelled-text text-xs font-semibold">
                            {resultLabel}
                        </TypographyH4>
                    ) : null}
                </LeftCell>
                <TypographySpan className="text-cancelled-fight-text flex-1 text-sm">
                    <TypographySpan className="font-semibold">
                        {fighter1Name}
                    </TypographySpan>{' '}
                    <TypographySpan className="font-normal">vs</TypographySpan>{' '}
                    <TypographySpan className="font-semibold">
                        {fighter2Name}
                    </TypographySpan>
                </TypographySpan>
            </View>
            {reason ? (
                <LeftCell width={leftWidth} onWidth={onWidth} align="items-end">
                    <TypographySpan className="text-cancelled-reason text-right text-xs">
                        {reason}
                    </TypographySpan>
                </LeftCell>
            ) : null}
        </View>
    );
}
