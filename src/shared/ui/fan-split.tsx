import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

type FanSplitProps = {
    leftPercent: number;
    rightPercent: number;
    drawPercent?: number;
    label: string;
    note?: string;
    tone?: 'light' | 'dark';
    className?: string;
};

const TONES = {
    light: {
        left: 'text-primary-text',
        right: 'text-ink',
        loser: 'text-text-disabled',
        muted: 'text-text-muted',
        draw: 'bg-switch-off',
        rightBar: 'bg-ink',
    },
    dark: {
        left: 'text-on-dark',
        right: 'text-on-dark',
        loser: 'text-on-dark-muted',
        muted: 'text-on-dark-muted',
        draw: 'bg-on-dark-track',
        rightBar: 'bg-on-dark',
    },
} as const;

function FanSplit({
    leftPercent,
    rightPercent,
    drawPercent = 0,
    label,
    note = `Grey: ${drawPercent}% of fans had it even after the deduction`,
    tone = 'light',
    className,
}: FanSplitProps) {
    const colors = TONES[tone];
    const segments = [
        { key: 'left', share: leftPercent, color: 'bg-primary' },
        { key: 'draw', share: drawPercent, color: colors.draw },
        { key: 'right', share: rightPercent, color: colors.rightBar },
    ].filter(segment => segment.share > 0);

    return (
        <View
            accessible
            aria-label={`${label}: ${leftPercent}% to ${rightPercent}%`}
            className={cn('gap-3.5', className)}
        >
            <View className="flex-row items-center justify-between">
                <Text
                    className={cn(
                        'font-display text-number-split',
                        colors.left,
                        rightPercent > leftPercent && colors.loser,
                    )}
                >
                    {`${leftPercent}%`}
                </Text>
                <Text
                    className={cn('text-caption font-semibold', colors.muted)}
                >
                    {label}
                </Text>
                <Text
                    className={cn(
                        'font-display text-number-split',
                        colors.right,
                        leftPercent > rightPercent && colors.loser,
                    )}
                >
                    {`${rightPercent}%`}
                </Text>
            </View>
            <View className="h-2 flex-row gap-0.5 overflow-hidden rounded-xs">
                {segments.map(segment => (
                    <View
                        key={segment.key}
                        className={segment.color}
                        style={{ flex: segment.share }}
                    />
                ))}
            </View>
            {drawPercent > 0 ? (
                <Text className={cn('text-micro text-center', colors.muted)}>
                    {note}
                </Text>
            ) : null}
        </View>
    );
}

export type { FanSplitProps };
export { FanSplit };
