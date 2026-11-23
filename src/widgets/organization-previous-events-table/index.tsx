import { FlashList } from '@shopify/flash-list';
import { Link } from 'expo-router';
import type { ReactElement } from 'react';
import { Pressable, View } from 'react-native';

import { EventDateBadge, StatusBadge } from '@/entities/event';
import {
    type OrganizationEventResponse,
    useGetOrganizationEventsInfinite,
} from '@/entities/organization';

import { useListEndReached } from '@/shared/hooks/use-list-end-reached';
import { cn } from '@/shared/lib/class-names/cn';
import { Spinner } from '@/shared/ui/spinner';
import { Text } from '@/shared/ui/text';
import { TypographyP, TypographySmall } from '@/shared/ui/typography';

interface OrganizationPreviousEventsTableProps {
    organizationSlug: string;
    /** Screen content above the list: the list is the screen's scroller. */
    ListHeaderComponent?: ReactElement;
    refreshControl?: ReactElement;
}

interface PastEventCardProps {
    event: OrganizationEventResponse;
    index: number;
}

function PastEventCard({ event, index }: PastEventCardProps) {
    return (
        <Link href={`/events/${event.slug}`} asChild>
            <Pressable
                role="link"
                className={cn(
                    'flex-row items-center gap-4 rounded-2xl p-4',
                    index % 2 !== 0 ? 'bg-background' : 'bg-surface-1',
                )}
            >
                {event.date && (
                    <EventDateBadge
                        dateStr={event.date}
                        time={event.time}
                        startsAt={event.startsAt}
                    />
                )}
                <View className="flex-1 gap-0.5">
                    <View className="flex-row flex-wrap items-center gap-2">
                        <TypographyP className="leading-[1.4] font-bold">
                            {`${event.name}:`}
                        </TypographyP>
                        {event.status === 'cancelled' && (
                            <StatusBadge>Cancelled</StatusBadge>
                        )}
                    </View>
                    <TypographySmall className="leading-[1.4] font-medium">
                        {event.title ?? 'Event Details TBA'}
                    </TypographySmall>
                    <TypographySmall className="text-tertiary line-clamp-1 leading-[1.4] font-medium">
                        {event.location ?? 'Location TBA'}
                    </TypographySmall>
                </View>
            </Pressable>
        </Link>
    );
}

function CardGap() {
    return <View className="h-4" />;
}

/**
 * Past (finished and cancelled) events of an organization, loaded page by
 * page while scrolling. Hosts the organization screen: the screen content
 * comes in as `ListHeaderComponent`.
 */
export function OrganizationPreviousEventsTable({
    organizationSlug,
    ListHeaderComponent,
    refreshControl,
}: OrganizationPreviousEventsTableProps) {
    const {
        events,
        isLoading,
        isFetchingNextPage,
        hasNextPage,
        fetchNextPage,
    } = useGetOrganizationEventsInfinite(organizationSlug, [
        'finished',
        'cancelled',
    ]);
    const endReached = useListEndReached({
        hasNextPage,
        isFetchingNextPage,
        fetchNextPage,
    });

    // Web renders nothing when the list is empty or the request failed.
    const showSection = isLoading || events.length > 0;
    const header = (
        <>
            {ListHeaderComponent}
            {showSection && (
                <Text
                    role="heading"
                    aria-level={2}
                    className={cn(
                        'text-foreground mb-4 text-xl font-semibold',
                        ListHeaderComponent && 'mt-8',
                    )}
                >
                    Past events
                </Text>
            )}
            {isLoading && (
                <View className="items-center justify-center py-12">
                    <Spinner className="size-8" />
                </View>
            )}
        </>
    );

    return (
        <FlashList
            data={events}
            keyExtractor={event => String(event.id)}
            renderItem={({ item, index }) => (
                <PastEventCard event={item} index={index} />
            )}
            ItemSeparatorComponent={CardGap}
            ListHeaderComponent={header}
            ListFooterComponent={
                isFetchingNextPage ? (
                    <View className="items-center justify-center py-6">
                        <Spinner className="size-6" />
                    </View>
                ) : null
            }
            // FlashList's ScrollView comes from Uniwind, so the class applies.
            contentContainerClassName="px-6 py-8"
            refreshControl={refreshControl}
            {...endReached}
        />
    );
}
