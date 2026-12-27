import MapPin from 'lucide-react-native/icons/map-pin';
import { View } from 'react-native';

import { entityHref } from '@/shared/config/entity-href';
import { EntityLink } from '@/shared/config/entity-link';
import { EventPoster } from '@/shared/ui/event-poster';
import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

import type { ExploreEventItem } from '../types/explore-events.type';

export function ExploreEventRow({ event }: { event: ExploreEventItem }) {
    return (
        <EntityLink
            href={entityHref.event(event.slug)}
            aria-label={`${event.title}, ${event.when}`}
            className="border-divider flex-row gap-3.5 border-b py-3 active:opacity-70"
        >
            <EventPoster imageUri={event.posterUri} title={event.name} size="thumb" />
            <View className="min-w-0 flex-1 gap-[3px]">
                <Text className="text-micro text-primary-text font-semibold uppercase">
                    {event.when}
                </Text>
                <Text numberOfLines={2} className="text-body-lg font-semibold">
                    {event.title}
                </Text>
                <Text className="text-caption text-text-muted">{event.organization}</Text>
                {event.location ? (
                    <View className="flex-row items-center gap-1">
                        <Icon as={MapPin} className="text-text-muted size-3.5" />
                        <Text numberOfLines={1} className="text-caption text-text-muted flex-1">
                            {event.location}
                        </Text>
                    </View>
                ) : null}
            </View>
        </EntityLink>
    );
}
