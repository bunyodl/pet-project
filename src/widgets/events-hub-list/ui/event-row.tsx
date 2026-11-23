import { Link } from 'expo-router';
import { MapPin } from 'lucide-react-native';
import { Pressable, View } from 'react-native';

import type { EventSummaryResponse } from '@/entities/event';

import { routes } from '@/shared/config/routes';
import { DateTile } from '@/shared/ui/date-tile';
import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

import { formatTileParts } from '../lib/format-event-date';
import { RowTag } from './row-tag';

type EventRowProps = {
    event: EventSummaryResponse;
    mode: 'upcoming' | 'past';
};

export function EventRow({ event, mode }: EventRowProps) {
    const { month, day } = formatTileParts(event);

    return (
        <View className="px-4">
            <Link href={routes.event(event.slug)} asChild>
                <Pressable
                    role="link"
                    aria-label={event.fullName}
                    className="border-divider flex-row items-center gap-3.5 border-b py-3.5 active:opacity-70"
                >
                    <DateTile month={month} day={day} size="lg" />
                    <View className="min-w-0 flex-1 gap-1">
                        <Text
                            numberOfLines={2}
                            className="text-body-lg font-semibold"
                        >
                            {event.name}
                        </Text>
                        <Text
                            numberOfLines={1}
                            className="text-body-sm text-text-muted"
                        >
                            {event.organizationName}
                        </Text>
                        {event.location ? (
                            <View className="flex-row items-center gap-1">
                                <Icon
                                    as={MapPin}
                                    className="text-text-muted size-3.5"
                                />
                                <Text
                                    numberOfLines={1}
                                    className="text-caption text-text-muted shrink"
                                >
                                    {event.location}
                                </Text>
                            </View>
                        ) : null}
                    </View>
                    <RowTag event={event} mode={mode} />
                </Pressable>
            </Link>
        </View>
    );
}
