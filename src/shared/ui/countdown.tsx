import { View } from 'react-native';
import Animated, { useReducedMotion } from 'react-native-reanimated';

import { motion, pulseLowOpacity } from '@/shared/config/motion';
import { Text } from '@/shared/ui/text';
import { cn } from '@/shared/utils/cn';

type CountdownProps = {
    startsAt: number;
    now: number;
    title?: string;
    subline?: string;
    variant?: 'panel' | 'row';
    className?: string;
};

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

const PULSE = {
    from: { opacity: 1 },
    '50%': { opacity: pulseLowOpacity },
    to: { opacity: 1 },
};

const pad = (value: number) => String(value).padStart(2, '0');

function PulseDot({ className }: { className: string }) {
    const reduceMotion = useReducedMotion();

    return (
        <Animated.View
            aria-hidden
            className={className}
            style={
                reduceMotion
                    ? undefined
                    : {
                          animationName: PULSE,
                          animationDuration: motion.pulse,
                          animationIterationCount: 'infinite',
                          animationTimingFunction: 'ease-in-out',
                      }
            }
        />
    );
}

function Countdown({
    startsAt,
    now,
    title,
    subline,
    variant = 'panel',
    className,
}: CountdownProps) {
    const remaining = startsAt - now;
    const days = Math.floor(remaining / DAY);
    const hours = Math.floor((remaining % DAY) / HOUR);
    const minutes = Math.floor((remaining % HOUR) / MINUTE);
    const started = remaining <= 0;
    const soon = !started && remaining < HOUR;

    if (variant === 'row') {
        if (started) {
            return null;
        }
        const parts = `${pad(hours)}h ${pad(minutes)}m`;
        return (
            <View
                role="timer"
                className={cn(
                    'bg-surface flex-row items-center gap-2 rounded-lg px-4 py-3',
                    className,
                )}
            >
                <Text className="text-body-sm text-text-muted">Starts in</Text>
                <Text className="text-body-sm text-text-muted">·</Text>
                <Text className="font-display text-number-sm text-ink">
                    {days > 0 ? `${days}d ${parts}` : parts}
                </Text>
            </View>
        );
    }

    const cells = [
        ...(days > 0 ? [{ label: 'Days', value: days }] : []),
        { label: 'Hours', value: hours },
        { label: 'Minutes', value: minutes },
    ];

    return (
        <View
            role="timer"
            aria-label={
                started
                    ? 'Started'
                    : `Starts in ${days} days ${hours} hours ${minutes} minutes`
            }
            className={cn('bg-navy greyball-border gap-3 p-4.5', className)}
        >
            {started ? (
                <>
                    <View className="bg-live h-6 flex-row items-center gap-1.25 self-start rounded-sm px-2">
                        <PulseDot className="bg-on-dark rounded-pill size-1.5" />
                        <Text className="text-micro text-on-dark font-bold tracking-[0.5px]">
                            LIVE
                        </Text>
                    </View>
                    <Text className="text-body-lg text-on-dark font-semibold">
                        {subline}
                    </Text>
                </>
            ) : soon ? (
                <View className="bg-primary/22 border-primary/60 flex-row items-center gap-3 rounded-lg border px-4 py-3.5">
                    <PulseDot className="bg-primary rounded-pill shadow-focus size-2.5" />
                    <View className="flex-1 gap-0.5">
                        <Text className="font-display text-on-dark text-[22px]">
                            {`Starts in ${Math.max(1, minutes)} min`}
                        </Text>
                        {subline ? (
                            <Text className="text-caption text-on-dark-muted">
                                {subline}
                            </Text>
                        ) : null}
                    </View>
                </View>
            ) : (
                <>
                    {title ? (
                        <Text className="text-card-title text-on-dark font-bold">
                            {title}
                        </Text>
                    ) : null}
                    <View className="flex-row gap-2">
                        {cells.map(cell => (
                            <View
                                key={cell.label}
                                className="bg-on-dark-fill flex-1 items-center gap-0.5 rounded-md py-2.5"
                            >
                                <Text className="font-display text-on-dark text-[22px]">
                                    {pad(cell.value)}
                                </Text>
                                <Text className="text-tab-label text-on-dark-muted font-normal">
                                    {cell.label}
                                </Text>
                            </View>
                        ))}
                    </View>
                </>
            )}
        </View>
    );
}

export type { CountdownProps };
export { Countdown };
