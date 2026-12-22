import { Logo } from '@/shared/ui/logo';
import { Text } from '@/shared/ui/text';

import type { WrappedSlideProps } from '../../types/wrapped-slide.type';
import { WrappedEntrance } from '../wrapped-entrance';

const LOGO_HEIGHT = 101;

const COPY = {
    headline: 'Your year in fights is wrapped.',
    sub: (picks: number, events: number, hasTitle: boolean) =>
        `${picks} picks. ${events} events.${hasTitle ? ' One title.' : ''} Let’s go through it.`,
};

export function SlideIntro({ year }: WrappedSlideProps) {
    return (
        <>
            <WrappedEntrance kind="pop" delay={0} className="self-start">
                <Logo variant="white-g" height={LOGO_HEIGHT} />
            </WrappedEntrance>
            <WrappedEntrance kind="pop" delay={0.4}>
                <Text className="font-display text-on-dark leading-numeral text-[120px] tracking-[-3px]">
                    {String(year.year)}
                </Text>
            </WrappedEntrance>
            <WrappedEntrance kind="rise" delay={0.8}>
                <Text className="text-title text-on-dark leading-[1.3] font-semibold tracking-normal">
                    {COPY.headline}
                </Text>
            </WrappedEntrance>
            <WrappedEntrance kind="rise" delay={1.2}>
                <Text className="text-body-lg text-on-dark/78 leading-[1.5]">
                    {COPY.sub(
                        year.summary.picks,
                        year.summary.events,
                        year.title !== null,
                    )}
                </Text>
            </WrappedEntrance>
        </>
    );
}
