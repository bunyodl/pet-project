// biome-ignore-all lint/correctness/noReactNativeRawText: demo-only; StatusBadge wraps its string child in kit Badge, it is not on the lint skip list yet
import type { ReactNode } from 'react';
import { ScrollView, View } from 'react-native';

import {
    EventDateBadge,
    type EventSummaryResponse,
    EventsEmptyState,
    EventsErrorState,
    EventsLoadingState,
    EventsSliderCard,
    FightweekMarquee,
    StatusBadge,
    UpcomingEventsEmptyState,
    UpcomingEventsErrorState,
    UpcomingEventsLoadingState,
    UpcomingEventsSliderCard,
} from '@/entities/event';

import type {
    DateString,
    DateTimeString,
    URIString,
} from '@/shared/types/branded.type';
import { Text } from '@/shared/ui/text';

// Image URLs copied from src/tests/fixtures/event/get-events/featured.json.
const BANNER =
    'https://greyball-files.s3.amazonaws.com/events/01HQ5V0TX8ZGGKTCC02S2Y7CGA.jpeg' as URIString;
const POSTER =
    'https://greyball-files.s3.amazonaws.com/events/01HQ60Q8GE4VXYBK2KFQBWCYCH.jpeg' as URIString;

const BASE_EVENT: EventSummaryResponse = {
    id: 1,
    slug: 'demo-fight-night-1',
    fullName: 'Demo Fight Night 1: Alpha vs. Bravo',
    name: 'Demo Fight Night 1',
    title: 'Alpha vs. Bravo',
    date: '2026-08-01' as DateString,
    time: '19:00:00' as DateTimeString,
    timezone: 'America/New_York',
    startsAt: '2026-08-01T23:00:00.000Z' as DateTimeString,
    location: null,
    venue: null,
    bannerURI: BANNER,
    posterURI: POSTER,
    ticketingURI: null,
    featured: true,
    tapologyId: null,
    status: 'scheduled',
    organizationId: 1,
    organizationLogoURI: null,
    organizationName: 'Demo Organization',
    organizationAlias: 'DEMO',
    organizationSlug: 'demo-organization',
    mediaLinks: [],
    predictionsEnabled: false,
    resultsStatus: 'Pending',
    updatedAt: null,
};

const NO_IMAGES: EventSummaryResponse = {
    ...BASE_EVENT,
    id: 2,
    slug: 'demo-fight-night-2',
    fullName: 'Demo Fight Night 2: Charlie vs. Delta',
    name: 'Demo Fight Night 2',
    title: null,
    bannerURI: null,
    posterURI: null,
};

const NO_DATE: EventSummaryResponse = {
    ...BASE_EVENT,
    id: 3,
    slug: 'demo-fight-night-3',
    fullName: 'Demo Fight Night 3: Echo vs. Foxtrot',
    name: 'Demo Fight Night 3',
    title: 'Echo vs. Foxtrot',
    date: null,
    time: null,
    startsAt: null,
};

function Section({ label, children }: { label: string; children: ReactNode }) {
    return (
        <View className="gap-2">
            <Text className="text-muted-foreground px-4 text-xs">{label}</Text>
            {children}
        </View>
    );
}

export default function EventUiScreen() {
    return (
        <ScrollView
            className="bg-background flex-1"
            contentContainerClassName="gap-8 pt-safe pb-12"
        >
            <Text className="px-4 text-2xl font-bold">Event UI</Text>
            <Section label="EventDateBadge: date / date + start time / no date">
                <View className="flex-row gap-4 px-4">
                    <EventDateBadge dateStr={BASE_EVENT.date} />
                    <EventDateBadge
                        dateStr={BASE_EVENT.date}
                        time={BASE_EVENT.time}
                        startsAt={BASE_EVENT.startsAt}
                    />
                    <EventDateBadge dateStr={null} />
                </View>
            </Section>
            <Section label="StatusBadge">
                <View className="px-4">
                    <StatusBadge>Cancelled</StatusBadge>
                </View>
            </Section>
            <Section label="EventsSliderCard: banner / no banner (380 wide)">
                <View className="w-[380px] gap-4 self-center">
                    <EventsSliderCard event={BASE_EVENT} priority />
                    <EventsSliderCard event={NO_IMAGES} />
                </View>
            </Section>
            <Section label="EventsLoadingState">
                <EventsLoadingState />
            </Section>
            <Section label="EventsErrorState">
                <EventsErrorState />
            </Section>
            <Section label="EventsEmptyState">
                <EventsEmptyState />
            </Section>
            <Section label="FightweekMarquee">
                <FightweekMarquee />
            </Section>
            <Section label="UpcomingEventsSliderCard: title / title null, no poster / no date">
                <View className="flex-row flex-wrap gap-3 px-1">
                    {[BASE_EVENT, NO_IMAGES, NO_DATE].map(event => (
                        <View key={event.id} className="w-[185px]">
                            <UpcomingEventsSliderCard event={event} />
                        </View>
                    ))}
                </View>
            </Section>
            <Section label="UpcomingEventsLoadingState">
                <View className="pl-6">
                    <UpcomingEventsLoadingState />
                </View>
            </Section>
            <Section label="UpcomingEventsErrorState">
                <UpcomingEventsErrorState />
            </Section>
            <Section label="UpcomingEventsEmptyState">
                <UpcomingEventsEmptyState />
            </Section>
        </ScrollView>
    );
}
