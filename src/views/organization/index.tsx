import { type UseQueryResult, useQueryClient } from '@tanstack/react-query';
import type { ReactElement } from 'react';
import { RefreshControl, View } from 'react-native';

import { NotFoundView } from '@/views/not-found';
import { RouteErrorView } from '@/views/route-error';

import { OrganizationPreviousEventsTable } from '@/widgets/organization-previous-events-table';

import { isWithinFightweek } from '@/entities/event';
import {
    buildOrganizationAboutText,
    type OrganizationDetailsResponse,
    type OrganizationEventResponse,
    OrganizationEventsSlider,
    OrganizationHeader,
    OrganizationUpcomingEventsSlider,
    organizationQueryKeys,
    useGetOrganizationDetails,
    useGetOrganizationEvents,
} from '@/entities/organization';

import { OFFLINE_ACTION_MESSAGE } from '@/shared/lib/offline/require-online';
import { usePullToRefresh } from '@/shared/lib/offline/use-pull-to-refresh';
import { ScreenEnter } from '@/shared/ui/screen-enter';
import { isNotFoundError } from '@/shared/utils/handle-api-error';

import { OrganizationDetailsSkeleton } from './skeleton';

const PAST_EVENT_STATUSES = ['finished', 'cancelled'] as const;

interface OrganizationDetailsPageProps {
    slug: string;
}

// Settled: answered, failed, or paused offline with nothing saved.
function isSettled(query: UseQueryResult): boolean {
    return (
        query.data !== undefined ||
        query.error !== null ||
        query.fetchStatus === 'paused'
    );
}

/**
 * Organization details page: header, fight week and scheduled events above
 * the infinite list of past events, which is the screen's scroller.
 * Three requests, as the web: details, scheduled events, past-events count.
 */
export function OrganizationDetailsPage({
    slug,
}: OrganizationDetailsPageProps) {
    const queryClient = useQueryClient();
    const details = useGetOrganizationDetails({ organizationSlug: slug });
    const scheduled = useGetOrganizationEvents({
        organizationSlug: slug,
        status: 'scheduled',
    });
    const pastCount = useGetOrganizationEvents({
        organizationSlug: slug,
        status: [...PAST_EVENT_STATUSES],
        limit: 1,
    });

    const refetchPastEvents = () =>
        queryClient.refetchQueries({
            queryKey: organizationQueryKeys.infiniteEvents({
                organizationSlug: slug,
                status: [...PAST_EVENT_STATUSES],
            }),
        });
    const { refreshing, onRefresh } = usePullToRefresh(
        details.refetch,
        scheduled.refetch,
        pastCount.refetch,
        refetchPastEvents,
    );

    // Saved or fresh details win: a failed background refetch keeps them shown.
    const organizationDetails = details.data?.organizationDetails;

    if (organizationDetails && isSettled(scheduled) && isSettled(pastCount)) {
        return (
            <OrganizationContent
                organizationDetails={organizationDetails}
                slug={slug}
                scheduledEvents={scheduled.data?.events ?? []}
                upcomingEventsCount={scheduled.data?.eventsCount ?? 0}
                pastEventsCount={pastCount.data?.eventsCount ?? 0}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                    />
                }
            />
        );
    }

    if (!organizationDetails) {
        const retry = () =>
            Promise.all([
                details.refetch(),
                scheduled.refetch(),
                pastCount.refetch(),
            ]);

        if (isNotFoundError(details.error)) return <NotFoundView />;

        if (details.error) {
            return (
                <RouteErrorView
                    title="Unable to load organization"
                    description="Something went wrong while fetching organization details."
                    onRetry={retry}
                />
            );
        }

        // Offline with nothing saved: the request waits instead of failing.
        if (details.fetchStatus === 'paused') {
            return (
                <RouteErrorView
                    title="Unable to load organization"
                    description={OFFLINE_ACTION_MESSAGE}
                    onRetry={retry}
                />
            );
        }
    }

    return <OrganizationDetailsSkeleton />;
}

interface OrganizationContentProps {
    organizationDetails: OrganizationDetailsResponse;
    slug: string;
    scheduledEvents: OrganizationEventResponse[];
    upcomingEventsCount: number;
    pastEventsCount: number;
    refreshControl: ReactElement;
}

function OrganizationContent({
    organizationDetails,
    slug,
    scheduledEvents,
    upcomingEventsCount,
    pastEventsCount,
    refreshControl,
}: OrganizationContentProps) {
    const { fullName, alias, headquarters, foundedOn, ownedBy } =
        organizationDetails;

    const fightweekEvents = scheduledEvents.filter(
        event => event.bannerURI && event.date && isWithinFightweek(event.date),
    );
    const aboutText =
        buildOrganizationAboutText({
            fullName,
            alias,
            headquarters,
            foundedOn,
            ownedBy,
            upcomingEventsCount,
            pastEventsCount,
        }) ?? undefined;

    return (
        <ScreenEnter>
            <OrganizationPreviousEventsTable
                organizationSlug={slug}
                refreshControl={refreshControl}
                ListHeaderComponent={
                    <View className="flex-col gap-8">
                        <OrganizationHeader
                            organizationDetails={organizationDetails}
                            aboutText={aboutText}
                        />
                        <OrganizationEventsSlider events={fightweekEvents} />
                        <OrganizationUpcomingEventsSlider
                            events={scheduledEvents}
                            organizationName={organizationDetails.alias}
                        />
                    </View>
                }
            />
        </ScreenEnter>
    );
}
