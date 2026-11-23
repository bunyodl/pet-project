import { Link } from 'expo-router';
import { Pressable, View } from 'react-native';

import type { EventSummaryResponse } from '@/entities/event';

import { routes } from '@/shared/config/routes';
import { EventPoster } from '@/shared/ui/event-poster';
import { Text } from '@/shared/ui/text';

import { formatShortDate, formatTimeUntil } from '../lib/format-event-date';

type FeaturedCardProps = { event: EventSummaryResponse; now: number };

export function FeaturedCard({ event, now }: FeaturedCardProps) {
    const until = formatTimeUntil(event, now);
    const place = [formatShortDate(event), event.venue ?? event.location];

    return (
        <View className="px-4 pt-6">
            <Link href={routes.event(event.slug)} asChild>
                <Pressable
                    role="link"
                    aria-label={`Featured: ${event.fullName}`}
                    className="bg-navy greyball-border overflow-hidden active:opacity-90"
                >
                    <EventPoster
                        imageUri={event.posterURI}
                        title={event.name}
                        size="card"
                    >
                        <View className="bg-on-dark-fill h-6.5 justify-center rounded-full px-2.5">
                            <Text className="text-micro text-on-dark font-semibold">
                                Featured
                            </Text>
                        </View>
                    </EventPoster>
                    <View className="bg-navy -mt-3 flex-row items-center gap-3 px-4.5 pt-7 pb-4.5">
                        <View className="flex-1 gap-1">
                            <Text
                                numberOfLines={2}
                                className="text-card-title text-on-dark font-semibold"
                            >
                                {event.fullName}
                            </Text>
                            <Text
                                numberOfLines={1}
                                className="text-caption text-on-dark-muted"
                            >
                                {place.filter(Boolean).join(' · ')}
                            </Text>
                        </View>
                        {until ? (
                            <View className="bg-on-dark-fill rounded-md px-2.5 py-2">
                                <Text className="text-on-dark font-display text-[13px]">
                                    {until}
                                </Text>
                            </View>
                        ) : null}
                    </View>
                </Pressable>
            </Link>
        </View>
    );
}
