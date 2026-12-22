import { Text } from '@/shared/ui/text';

import type { WrappedSlideProps } from '../../types/wrapped-slide.type';
import { WrappedEntrance } from '../wrapped-entrance';
import { WrappedSlideLabel } from '../wrapped-slide-label';
import { WrappedSummaryCard } from '../wrapped-summary-card';

const COPY = {
    label: (year: number) => `That was your ${year}`,
    signOff: 'See you in the cage next year.',
};

export function SlideYourYear({ year, user }: WrappedSlideProps) {
    return (
        <>
            <WrappedSlideLabel>{COPY.label(year.year)}</WrappedSlideLabel>
            <WrappedEntrance kind="pop" delay={0.3}>
                <WrappedSummaryCard year={year} user={user} />
            </WrappedEntrance>
            <WrappedEntrance kind="rise" delay={0.9}>
                <Text className="text-body-lg text-on-dark/78 leading-[1.5]">
                    {COPY.signOff}
                </Text>
            </WrappedEntrance>
        </>
    );
}
