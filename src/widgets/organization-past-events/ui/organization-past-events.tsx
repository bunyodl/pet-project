import { View } from 'react-native';

import { useGetOrganizationEventsInfinite } from '@/entities/organization';

import { Button } from '@/shared/ui/button';
import { Skeleton } from '@/shared/ui/skeleton';
import { Typography } from '@/shared/ui/typography-comp';

import {
    FIRST_PAGE_SIZE,
    NEXT_PAGE_SIZE,
    SKELETON_ROWS,
} from '../config/past-events-config';
import { PastEventRow } from './past-event-row';

export function OrganizationPastEvents({ slug }: { slug: string }) {
    const {
        events,
        isLoading,
        hasNextPage,
        isFetchingNextPage,
        fetchNextPage,
    } = useGetOrganizationEventsInfinite(slug, 'finished', {
        initialPageSize: FIRST_PAGE_SIZE,
        pageSize: NEXT_PAGE_SIZE,
    });

    if (!isLoading && events.length === 0) return null;

    return (
        <View className="px-4 pt-8">
            <Typography
                variant="section"
                role="heading"
                aria-level={2}
                className="mb-1"
            >
                Past Events
            </Typography>
            {isLoading
                ? SKELETON_ROWS.map(row => (
                      <Skeleton key={row} className="my-3.5 h-10 rounded-lg" />
                  ))
                : events.map(event => (
                      <PastEventRow key={event.id} event={event} />
                  ))}
            {hasNextPage ? (
                <Button
                    variant="ghost"
                    shape="pill"
                    className="mt-2 h-11"
                    loading={isFetchingNextPage}
                    onPress={fetchNextPage}
                >
                    Show more
                </Button>
            ) : null}
        </View>
    );
}
