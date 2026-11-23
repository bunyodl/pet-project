import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { PulseDot } from '@/shared/ui/pulse-dot';
import { Tag } from '@/shared/ui/tag';
import { Text } from '@/shared/ui/text';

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

const pad = (value: number) => String(value).padStart(2, '0');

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
                    <Tag variant="live" label="LIVE" />
                    <Text className="text-body-lg text-on-dark font-semibold">
                        {subline}
                    </Text>
                </>
            ) : soon ? (
                <View className="bg-primary/22 flex-row items-center gap-3 rounded-lg px-4 py-3.5">
                    <View
                        pointerEvents="none"
                        className="border-primary/60 absolute inset-0 rounded-lg border"
                    />
                    <PulseDot className="bg-primary shadow-focus size-2.5" />
                    <View className="flex-1 gap-0.5">
                        <Text className="font-display text-on-dark text-number-cell">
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
                                <Text className="font-display text-on-dark text-number-cell">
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
