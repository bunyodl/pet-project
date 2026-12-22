import { View } from 'react-native';

import { Text } from '@/shared/ui/text';

import type { WrappedSlideProps } from '../../types/wrapped-slide.type';
import { WrappedEntrance } from '../wrapped-entrance';
import { WrappedSlideLabel } from '../wrapped-slide-label';

const COPY = {
    label: (year: number) => `Your ${year} title`,
    brand: (year: number) => `GREYBALL WRAPPED · ${year}`,
    others: (titles: string[]) =>
        `Other titles this year: ${titles.join(', ')}.`,
};

export function SlideTitle({ year }: WrappedSlideProps) {
    const title = year.title;
    if (!title) return null;

    return (
        <>
            <WrappedSlideLabel>{COPY.label(year.year)}</WrappedSlideLabel>
            <WrappedEntrance kind="pop" delay={0.4}>
                <View className="from-gold-bright to-gold-border greyball-hero-border shadow-dialog gap-2.5 bg-linear-160 px-5.5 py-6.5">
                    <Text className="text-caption text-ink font-bold tracking-[1.2px]">
                        {COPY.brand(year.year)}
                    </Text>
                    <Text className="font-display text-ink text-[40px] leading-none tracking-[-1px]">
                        {title.name}
                    </Text>
                    <Text className="text-body text-ink leading-[1.45]">
                        {title.reason}
                    </Text>
                </View>
            </WrappedEntrance>
            {year.otherTitles.length > 0 ? (
                <WrappedEntrance kind="rise" delay={1}>
                    <Text className="text-body-lg text-on-dark/78 leading-[1.5]">
                        {COPY.others(year.otherTitles)}
                    </Text>
                </WrappedEntrance>
            ) : null}
        </>
    );
}
