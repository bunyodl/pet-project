import { ScrollView, View } from 'react-native';

import { FightWeekEventsSlider } from '@/widgets/fight-week-events-slider';

import { type EventSummaryResponse, FightweekMarquee } from '@/entities/event';

import type {
    DateString,
    DateTimeString,
    URIString,
} from '@/shared/types/branded.type';
import { Text } from '@/shared/ui/text';

// Banner URLs copied from src/tests/fixtures/event/get-events/featured.json.
const BANNERS = [
    'https://greyball-files.s3.amazonaws.com/events/01HQ5V0TX8ZGGKTCC02S2Y7CGA.jpeg',
    'https://greyball-files.s3.amazonaws.com/events/01HTCJ3J4T4RJ643AAG4JTWSR8.jpeg',
    null,
] as const;

function demoEvent(n: 1 | 2 | 3): EventSummaryResponse {
    return {
        id: n,
        slug: `demo-fight-night-${n}`,
        fullName: `Demo Fight Night ${n}: Alpha vs. Bravo`,
        name: `Demo Fight Night ${n}`,
        title: 'Alpha vs. Bravo',
        date: `2026-11-2${n}` as DateString,
        time: '20:00:00' as DateTimeString,
        timezone: 'America/New_York',
        startsAt: `2026-11-2${n}T01:00:00.000Z` as DateTimeString,
        location: null,
        venue: null,
        bannerURI: (BANNERS[n - 1] ?? null) as URIString | null,
        posterURI: null,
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
}

const ONE = [demoEvent(1)];
const TWO = [demoEvent(1), demoEvent(2)];
// The third has no banner: the card's placeholder.
const THREE = [demoEvent(1), demoEvent(2), demoEvent(3)];

export default function FightWeekScreen() {
    return (
        <ScrollView
            className="bg-background flex-1"
            contentContainerClassName="pt-safe pb-12"
        >
            {[ONE, TWO, THREE].map(events => (
                <View key={events.length}>
                    <Text className="text-muted-foreground px-4 py-2 text-xs">
                        {`FightWeekEventsSlider: ${events.length} event(s)`}
                    </Text>
                    <FightweekMarquee />
                    <FightWeekEventsSlider events={events} />
                </View>
            ))}
        </ScrollView>
    );
}
