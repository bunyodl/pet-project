import type { ReactNode } from 'react';
import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { CountdownCells } from '@/shared/ui/countdown-cells';
import { CountdownRow } from '@/shared/ui/countdown-row';
import { CountdownSoon } from '@/shared/ui/countdown-soon';
import { type CountdownTime, countdownTime } from '@/shared/ui/countdown-time';
import { Tag } from '@/shared/ui/tag';
import { Text } from '@/shared/ui/text';

interface CountdownProps {
    startsAt: number;
    now: number;
    title?: string;
    subline?: string;
    variant?: 'panel' | 'row';
    className?: string;
}

interface PanelBodyProps {
    time: CountdownTime;
    title?: string;
    subline?: string;
}

function panelBody({ time, title, subline }: PanelBodyProps): ReactNode {
    if (time.started) {
        return (
            <>
                <Tag variant="live" label="LIVE" />
                <Text className="text-body-lg text-on-dark font-semibold">{subline}</Text>
            </>
        );
    }
    if (time.soon) {
        return <CountdownSoon minutes={time.minutes} subline={subline} />;
    }
    return <CountdownCells time={time} title={title} />;
}

function Countdown({
    startsAt,
    now,
    title,
    subline,
    variant = 'panel',
    className,
}: CountdownProps) {
    const time = countdownTime(startsAt, now);

    if (variant === 'row') {
        return <CountdownRow time={time} className={className} />;
    }

    return (
        <View
            role="timer"
            aria-label={
                time.started
                    ? 'Started'
                    : `Starts in ${time.days} days ${time.hours} hours ${time.minutes} minutes`
            }
            className={cn('bg-navy greyball-border gap-3 p-4.5', className)}
        >
            {panelBody({ time, title, subline })}
        </View>
    );
}

export type { CountdownProps };
export { Countdown };
