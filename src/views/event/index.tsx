import { useQueryClient } from '@tanstack/react-query';
import { RefreshControl, ScrollView, View } from 'react-native';

import { NotFoundView } from '@/views/not-found';
import { RouteErrorView } from '@/views/route-error';

import { EventFightsResultList } from '@/widgets/prediction/event-list';

import {
    EventCancellationBanner,
    EventDetailsCard,
    type EventDetailsResponse,
    eventQueryKeys,
    useGetEventDetails,
} from '@/entities/event';

import { usePullToRefresh } from '@/shared/lib/offline/use-pull-to-refresh';
import { HeroBackgroundDecor } from '@/shared/ui/hero-background-decor';
import { ScreenEnter } from '@/shared/ui/screen-enter';
import { isNotFoundError } from '@/shared/utils/handle-api-error';

import { EventDetailsPageSkeleton } from './skeleton';

interface EventDetailsPageProps {
    event: EventDetailsResponse;
}

export function EventDetailsPage({ event }: EventDetailsPageProps) {
    const queryClient = useQueryClient();
    const refetchEvent = () =>
        queryClient.refetchQueries({
            queryKey: eventQueryKeys.detailsBySlug(event.slug),
        });
    const { refreshing, onRefresh } = usePullToRefresh(refetchEvent);

    return (
        <ScreenEnter>
            <ScrollView
                className="bg-background"
                contentContainerClassName="z-20 flex-col gap-10 px-6"
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                    />
                }
            >
                <View className="relative">
                    <HeroBackgroundDecor className="-top-48 left-1/2 -z-10 w-full max-w-100 shrink-0 -translate-x-1/2 overflow-visible" />
                    {event.status === 'cancelled' && (
                        <EventCancellationBanner />
                    )}
                    <EventDetailsCard eventDetails={event} />
                </View>
                <EventFightsResultList event={event} />
            </ScrollView>
        </ScreenEnter>
    );
}

interface EventDetailsDataProps {
    slug: string;
}

export function EventDetailsData({ slug }: EventDetailsDataProps) {
    const { data, error, refetch } = useGetEventDetails(slug);

    // Saved or fresh data wins: a failed background refetch keeps it shown.
    if (data) return <EventDetailsPage event={data.event} />;

    if (error) {
        if (isNotFoundError(error)) return <NotFoundView />;

        return <RouteErrorView onRetry={() => void refetch()} />;
    }

    return <EventDetailsPageSkeleton />;
}
