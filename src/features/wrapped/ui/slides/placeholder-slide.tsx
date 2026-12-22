import { Text } from '@/shared/ui/text';

import { WRAPPED_COPY } from '../../config/wrapped-copy';
import type { WrappedSlideProps } from '../../types/wrapped-slide.type';
import { WrappedEntrance } from '../wrapped-entrance';

export function PlaceholderSlide({ slide, year }: WrappedSlideProps) {
    return (
        <>
            <WrappedEntrance kind="rise" delay={0}>
                <Text className="text-body-lg text-on-dark-muted font-semibold">
                    {WRAPPED_COPY.brand(year.year)}
                </Text>
            </WrappedEntrance>
            <WrappedEntrance kind="pop" delay={0.3}>
                <Text className="font-display text-number-xl text-on-dark">
                    {WRAPPED_COPY.placeholder(slide)}
                </Text>
            </WrappedEntrance>
        </>
    );
}
