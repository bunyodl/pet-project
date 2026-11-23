import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

type ScoreRowProps = {
    leftScore: number;
    rightScore: number;
    max: number;
    label: string;
    tieLabel?: string;
    className?: string;
};

function fillWidth(score: number, max: number) {
    const share = max > 0 ? (score / max) * 100 : 0;
    return `${Math.min(100, Math.max(0, share))}%` as const;
}

function ScoreRow({
    leftScore,
    rightScore,
    max,
    label,
    tieLabel = 'Even',
    className,
}: ScoreRowProps) {
    const tied = leftScore === rightScore;
    const leftWins = leftScore > rightScore;
    const text = tied ? `${label} · ${tieLabel}` : label;

    return (
        <View
            accessible
            aria-label={`${text}: ${leftScore} to ${rightScore}`}
            className={cn(
                'border-border min-h-16 flex-row items-center gap-3 rounded-lg border px-3.5 py-2',
                className,
            )}
        >
            <Text
                className={cn(
                    'font-display text-number-md w-11',
                    leftWins && 'text-primary-text',
                    tied && 'text-ink',
                    !(leftWins || tied) && 'text-text-disabled',
                )}
            >
                {leftScore}
            </Text>
            <View className="flex-1 gap-1.5">
                <Text className="text-micro text-text-muted text-center font-semibold">
                    {text}
                </Text>
                <View className="h-2 flex-row gap-0.5">
                    <View className="bg-surface flex-1 flex-row justify-end overflow-hidden rounded-l-xs">
                        <View
                            className="bg-primary h-full"
                            style={{ width: fillWidth(leftScore, max) }}
                        />
                    </View>
                    <View className="bg-surface flex-1 flex-row overflow-hidden rounded-r-xs">
                        <View
                            className="bg-ink h-full"
                            style={{ width: fillWidth(rightScore, max) }}
                        />
                    </View>
                </View>
            </View>
            <Text
                className={cn(
                    'font-display text-number-md w-11 text-right',
                    rightScore >= leftScore ? 'text-ink' : 'text-text-disabled',
                )}
            >
                {rightScore}
            </Text>
        </View>
    );
}

export type { ScoreRowProps };
export { ScoreRow };
