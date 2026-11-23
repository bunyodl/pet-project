import { View } from 'react-native';

import { Text } from '@/shared/ui/text';
import { cn } from '@/shared/utils/cn';

type FanSplitProps = {
    leftPercent: number;
    rightPercent: number;
    drawPercent?: number;
    label: string;
    note?: string;
    className?: string;
};

function FanSplit({
    leftPercent,
    rightPercent,
    drawPercent = 0,
    label,
    note = `Grey: ${drawPercent}% of fans had it even after the deduction`,
    className,
}: FanSplitProps) {
    const segments = [
        { key: 'left', share: leftPercent, color: 'bg-primary' },
        { key: 'draw', share: drawPercent, color: 'bg-switch-off' },
        { key: 'right', share: rightPercent, color: 'bg-ink' },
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
                        'font-display text-primary-text text-[26px] leading-none',
                        rightPercent > leftPercent && 'text-text-disabled',
                    )}
                >
                    {`${leftPercent}%`}
                </Text>
                <Text className="text-caption text-text-muted font-semibold">
                    {label}
                </Text>
                <Text
                    className={cn(
                        'font-display text-ink text-[26px] leading-none',
                        leftPercent > rightPercent && 'text-text-disabled',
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
                <Text className="text-micro text-text-muted text-center">
                    {note}
                </Text>
            ) : null}
        </View>
    );
}

export type { FanSplitProps };
export { FanSplit };
