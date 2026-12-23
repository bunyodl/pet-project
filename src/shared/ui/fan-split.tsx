import { View } from 'react-native';
import Animated, { useReducedMotion } from 'react-native-reanimated';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

interface FanSplitProps {
    leftPercent: number;
    rightPercent: number;
    drawPercent?: number;
    label: string;
    note?: string | null;
    tone?: 'light' | 'dark';
    rightTone?: 'ink' | 'soft';
    grow?: boolean;
    className?: string;
}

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

const GROW_MS = 600;

function growFrom(transformOrigin: 'left' | 'center' | 'right') {
    return {
        transformOrigin,
        animationName: { from: { transform: [{ scaleX: 0 }] }, to: { transform: [{ scaleX: 1 }] } },
        animationDuration: GROW_MS,
        animationTimingFunction: 'ease-out',
        animationFillMode: 'both',
    } as const;
}

const GROW = { left: growFrom('left'), draw: growFrom('center'), right: growFrom('right') };

function FanSplit({
    leftPercent,
    rightPercent,
    drawPercent = 0,
    label,
    note = `Grey: ${drawPercent}% of fans had it even after the deduction`,
    tone = 'light',
    rightTone = 'ink',
    grow = false,
    className,
}: FanSplitProps) {
    const colors = TONES[tone];
    const reducedMotion = useReducedMotion();
    const rightBar =
        tone === 'light' && rightTone === 'soft' ? 'bg-sidebar-accent' : colors.rightBar;
    const segments = [
        { key: 'left', share: leftPercent, color: 'bg-primary' } as const,
        { key: 'draw', share: drawPercent, color: colors.draw } as const,
        { key: 'right', share: rightPercent, color: rightBar } as const,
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
                <Text className={cn('text-caption font-semibold', colors.muted)}>{label}</Text>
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
                    <Animated.View
                        key={segment.key}
                        className={segment.color}
                        style={[
                            { flex: segment.share },
                            grow && !reducedMotion ? GROW[segment.key] : undefined,
                        ]}
                    />
                ))}
            </View>
            {drawPercent > 0 && note !== null ? (
                <Text className={cn('text-micro text-center', colors.muted)}>{note}</Text>
            ) : null}
        </View>
    );
}

export type { FanSplitProps };
export { FanSplit };
