import { Text } from '@/shared/ui/text';

import type { WrappedSlideProps } from '../../types/wrapped-slide.type';
import { WrappedEntrance } from '../wrapped-entrance';
import { WrappedSlideLabel } from '../wrapped-slide-label';
import { WrappedStatCard } from '../wrapped-stat-card';
import { PicksChart } from './picks-chart';

const COPY = {
    label: 'This year you made',
    caption: (events: number) => `picks across ${events} events`,
    chart: (month: string) => `Picks per month · busiest: ${month}`,
};

export function SlidePicks({ year }: WrappedSlideProps) {
    return (
        <>
            <WrappedSlideLabel>{COPY.label}</WrappedSlideLabel>
            <WrappedEntrance kind="pop" delay={0.3}>
                <Text className="font-display text-number-hero text-on-dark">
                    {String(year.summary.picks)}
                </Text>
            </WrappedEntrance>
            <WrappedEntrance kind="rise" delay={0.6}>
                <Text className="text-on-dark text-[24px] leading-[1.3] font-semibold">
                    {COPY.caption(year.summary.events)}
                </Text>
            </WrappedEntrance>
            <WrappedStatCard delay={1}>
                <PicksChart
                    caption={COPY.chart(year.busiestMonth)}
                    picksPerMonth={year.picksPerMonth}
                />
            </WrappedStatCard>
        </>
    );
}
