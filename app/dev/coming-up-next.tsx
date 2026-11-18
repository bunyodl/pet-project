import { ScrollView } from 'react-native';

import { UpcomingEventsSlider } from '@/widgets/upcoming-events-slider';

import type { EventSummaryResponse } from '@/entities/event';

import type {
    DateString,
    DateTimeString,
    URIString,
} from '@/shared/types/branded.type';
import { Text } from '@/shared/ui/text';

// Poster URLs copied from src/tests/fixtures/event/get-events/featured.json
// (its first poster URL answers 403, so it is left out).
const POSTERS = [
    'https://greyball-files.s3.amazonaws.com/events/01HQ60Q8GE4VXYBK2KFQBWCYCH.jpeg',
    'https://greyball-files.s3.amazonaws.com/events/01HTCFFXKC25KKFE57WHZH4BEP.jpeg',
] as URIString[];

const TITLES = [
    'Alpha vs. Bravo',
    null,
    'Charlie vs. Delta',
    'Echo vs. Foxtrot: The Long Awaited Championship Rematch',
    'Golf vs. Hotel',
    'India vs. Juliett 2',
    'Kilo vs. Lima',
    'Mike vs. November',
];

const EVENTS: EventSummaryResponse[] = TITLES.map((title, index) => {
    const n = index + 1;
    const day = String(n).padStart(2, '0');
    return {
        id: n,
        slug: `demo-fight-night-${n}`,
        fullName: `Demo Fight Night ${n}${title ? `: ${title}` : ''}`,
        name: `Demo Fight Night ${n}`,
        title,
        date: `2026-12-${day}` as DateString,
        time: '19:00:00' as DateTimeString,
        timezone: 'America/New_York',
        startsAt: `2026-12-${day}T00:00:00.000Z` as DateTimeString,
        location: null,
        venue: null,
        bannerURI: null,
        // Every fourth event has no poster: shows the placeholder.
        posterURI: n % 4 === 0 ? null : (POSTERS[index % 2] ?? null),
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
});

export default function ComingUpNextScreen() {
    return (
        <ScrollView
            className="bg-background flex-1"
            contentContainerClassName="pt-safe pb-12"
        >
            <Text className="px-6 py-4 text-sm">
                Content above. Swipe a slider sideways; a vertical drag on it
                scrolls this page.
            </Text>
            <UpcomingEventsSlider events={EVENTS} />
            <UpcomingEventsSlider events={[]} />
            <UpcomingEventsSlider
                events={EVENTS.slice(0, 3)}
                title="Upcoming Demo Organization events"
            />
            <Text className="px-6 py-4 text-sm">Content below.</Text>
        </ScrollView>
    );
}
