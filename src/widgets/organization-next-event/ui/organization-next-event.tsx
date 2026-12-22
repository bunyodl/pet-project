import { Link } from 'expo-router';
import { Pressable, View } from 'react-native';

import type { OrganizationEventResponse } from '@/entities/organization';

import { routes } from '@/shared/config/routes';
import { useNow } from '@/shared/hooks/use-now';
import { EventPoster } from '@/shared/ui/event-poster';
import { Text } from '@/shared/ui/text';
import { Typography } from '@/shared/ui/typography-comp';

import { NOW_STEP_MS } from '../config/next-event-config';
import {
    formatDaysAway,
    formatNextEventLine,
} from '../lib/format-next-event-line';
import { pickNextEvent } from '../lib/pick-next-event';

type OrganizationNextEventProps = {
    scheduled: OrganizationEventResponse[];
};

export function OrganizationNextEvent({
    scheduled,
}: OrganizationNextEventProps) {
    const now = useNow(NOW_STEP_MS);
    const next = pickNextEvent(scheduled, now);
    if (!next) return null;

    const { event, start, daysAway } = next;
    const title = event.title ?? event.name;
    const line = formatNextEventLine(start, event.location);

    return (
        <View className="gap-3 px-4 pt-8">
            <Typography variant="section" role="heading" aria-level={2}>
                Next Event
            </Typography>
            <Link href={routes.event(event.slug)} asChild>
                <Pressable
                    role="link"
                    aria-label={`Next event, ${event.fullName}`}
                    className="bg-navy greyball-border overflow-hidden rounded-none active:opacity-90"
                >
                    <EventPoster
                        size="next"
                        imageUri={event.bannerURI ?? event.posterURI}
                        title={event.name}
                        className="rounded-none"
                    />
                    <View className="flex-row items-center justify-between gap-3 p-4">
                        <View className="min-w-0 flex-1 gap-0.75">
                            <Text
                                numberOfLines={1}
                                className="text-body-lg text-on-dark font-semibold"
                            >
                                {title}
                            </Text>
                            {line ? (
                                <Text
                                    numberOfLines={1}
                                    className="text-caption text-on-dark-muted"
                                >
                                    {line}
                                </Text>
                            ) : null}
                        </View>
                        {daysAway !== null ? (
                            <View className="bg-on-dark-fill rounded-[10px] px-2.5 py-2">
                                <Text className="font-display text-caption text-on-dark font-bold">
                                    {formatDaysAway(daysAway)}
                                </Text>
                            </View>
                        ) : null}
                    </View>
                </Pressable>
            </Link>
        </View>
    );
}
