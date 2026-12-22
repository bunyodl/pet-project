import { Link } from 'expo-router';
import { Pressable, View } from 'react-native';

import { type EventSummaryResponse, getEventDateParts } from '@/entities/event';

import { routes } from '@/shared/config/routes';
import { EventPoster } from '@/shared/ui/event-poster';
import { Text } from '@/shared/ui/text';

import { formatEventMeta } from '../lib/format-event-meta';
import { EventDateChip } from './event-date-chip';

type UpcomingEventCardProps = {
    event: EventSummaryResponse;
};

export function UpcomingEventCard({ event }: UpcomingEventCardProps) {
    const date = getEventDateParts(event);

    return (
        <Link href={routes.event(event.slug)} asChild>
            <Pressable role="link" className="w-62 gap-3 active:opacity-70">
                <EventPoster
                    size="next"
                    imageUri={event.bannerURI ?? event.posterURI}
                    title={event.name}
                    className="bg-navy h-35"
                >
                    {date ? (
                        <EventDateChip month={date.month} day={date.day} />
                    ) : null}
                </EventPoster>
                <View className="gap-1">
                    <Text
                        numberOfLines={1}
                        className="text-body-lg text-ink font-semibold"
                    >
                        {event.name}
                    </Text>
                    <Text
                        numberOfLines={1}
                        className="text-body-sm text-text-muted"
                    >
                        {formatEventMeta(event)}
                    </Text>
                </View>
            </Pressable>
        </Link>
    );
}
