import { Link } from 'expo-router';
import { Pressable, View } from 'react-native';

import { routes } from '@/shared/config/routes';
import { EventPoster } from '@/shared/ui/event-poster';
import { Text } from '@/shared/ui/text';

import { getCountdownStage } from '../lib/get-countdown-stage';
import { isLockOpen } from '../lib/get-lock-line';
import { useStageAnnouncement } from '../model/hooks/use-stage-announcement';
import type {
    FeaturedEventData,
    LiveBout,
} from '../types/featured-event-data.type';
import { FeaturedCta } from './featured-cta';
import { FeaturedStage } from './featured-stage';

const TITLE_CLASS = 'text-[22px] leading-[1.25] font-semibold text-on-dark';

type FeaturedEventCardProps = {
    event: FeaturedEventData;
    now: number;
    picked: number | null;
    liveBout: LiveBout | null;
    guardPredict: (action: () => void) => void;
};

export function FeaturedEventCard({
    event,
    now,
    picked,
    liveBout,
    guardPredict,
}: FeaturedEventCardProps) {
    const { startsAt } = event;
    const stage = getCountdownStage(startsAt, now);
    useStageAnnouncement(stage, event.name);
    const canPick = event.predictionsOpen && isLockOpen(event.lockAt, now);

    return (
        <Link href={routes.event(event.slug)} asChild>
            <Pressable
                accessible={false}
                className="bg-navy greyball-border overflow-hidden"
            >
                <EventPoster
                    size="card"
                    imageUri={event.imageUri}
                    title={event.name}
                >
                    <View className="bg-on-dark-fill h-7 justify-center rounded-full px-3">
                        <Text className="text-on-dark text-micro font-semibold">
                            {event.featured
                                ? 'Featured · Main Event'
                                : 'Main Event'}
                        </Text>
                    </View>
                </EventPoster>
                <View className="gap-4 p-5">
                    <View className="gap-1.5">
                        <Text role="heading" className={TITLE_CLASS}>
                            {event.title}
                        </Text>
                        <Text className="text-body-sm text-on-dark/78">
                            {event.whenLine}
                        </Text>
                    </View>
                    {startsAt !== null && stage !== 'none' ? (
                        <FeaturedStage
                            event={event}
                            startsAt={startsAt}
                            stage={stage}
                            now={now}
                            picked={picked}
                            liveBout={liveBout}
                        />
                    ) : null}
                    <FeaturedCta
                        slug={event.slug}
                        stage={stage}
                        canPick={canPick}
                        guardPredict={guardPredict}
                    />
                </View>
            </Pressable>
        </Link>
    );
}
