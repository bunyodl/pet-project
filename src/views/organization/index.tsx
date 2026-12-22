import { View } from 'react-native';

import { NotFoundView } from '@/widgets/not-found';

import { useGetOrganizationDetails } from '@/entities/organization';

import { isNotFoundError } from '@/shared/api/handle-api-error';
import { OfflineUpdatedCaption } from '@/shared/ui/offline-banner';

import { isSettled } from './lib/is-settled';
import { useOrganizationEvents } from './model/hooks/use-organization-events';
import { OrganizationScreen } from './ui/organization-screen';
import { OrganizationSkeleton } from './ui/organization-skeleton';
import { OrganizationUnavailable } from './ui/organization-unavailable';

export function OrganizationPage({ slug }: { slug: string }) {
    const details = useGetOrganizationDetails({ organizationSlug: slug });
    const { scheduled, past, refetchers } = useOrganizationEvents(slug);
    const organizationDetails = details.data?.organizationDetails;

    if (organizationDetails && isSettled(scheduled) && isSettled(past)) {
        return (
            <View className="flex-1">
                <OrganizationScreen
                    slug={slug}
                    details={organizationDetails}
                    scheduled={scheduled.data?.events ?? []}
                    upcomingCount={scheduled.data?.eventsCount}
                    pastCount={past.data?.eventsCount}
                    refetchers={[details.refetch, ...refetchers]}
                />
                <OfflineUpdatedCaption
                    updatedAt={details.dataUpdatedAt}
                    className="py-2"
                />
            </View>
        );
    }

    if (!organizationDetails) {
        if (details.error && isNotFoundError(details.error)) {
            return <NotFoundView />;
        }

        if (details.error || details.fetchStatus === 'paused') {
            return (
                <OrganizationUnavailable
                    offline={!details.error}
                    error={details.error}
                    onRetry={() => {
                        void details.refetch();
                        for (const refetch of refetchers) void refetch();
                    }}
                />
            );
        }
    }

    return <OrganizationSkeleton />;
}
