import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

interface ScoreRowProps {
    leftScore: number;
    rightScore: number;
    max: number;
    label: string;
    tieLabel?: string;
    variant?: 'default' | 'total';
    className?: string;
}

const LOOKS = {
    default: {
        number: 'text-number-md w-11',
        label: 'text-micro text-text-muted font-semibold',
        bar: 'h-2',
        left: 'bg-surface rounded-l-xs',
        right: 'bg-surface rounded-r-xs',
    },
    total: {
        number: 'text-number-lg w-13',
        label: 'text-micro text-ink font-bold',
        bar: 'h-2.5',
        left: 'bg-background rounded-l-full',
        right: 'bg-background rounded-r-full',
    },
} as const;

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
    variant = 'default',
    className,
}: ScoreRowProps) {
    const look = LOOKS[variant];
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
                    'font-display',
                    look.number,
                    leftWins && 'text-primary-text',
                    tied && 'text-ink',
                    !(leftWins || tied) && 'text-text-disabled',
                )}
            >
                {leftScore}
            </Text>
            <View className="flex-1 gap-1.5">
                <Text className={cn('text-center', look.label)}>{text}</Text>
                <View className={cn('flex-row gap-0.5', look.bar)}>
                    <View className={cn('flex-1 flex-row justify-end overflow-hidden', look.left)}>
                        <View
                            className="bg-primary h-full"
                            style={{ width: fillWidth(leftScore, max) }}
                        />
                    </View>
                    <View className={cn('flex-1 flex-row overflow-hidden', look.right)}>
                        <View
                            className="bg-ink h-full"
                            style={{ width: fillWidth(rightScore, max) }}
                        />
                    </View>
                </View>
            </View>
            <Text
                className={cn(
                    'font-display text-right',
                    look.number,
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
