import { RefreshControl, ScrollView, View } from 'react-native';

import { NotFoundView } from '@/views/not-found';
import { RouteErrorView } from '@/views/route-error';

import {
    type FighterDetailsResponse,
    useGetFighterDetails,
} from '@/entities/fighter';

import { OFFLINE_ACTION_MESSAGE } from '@/shared/lib/offline/require-online';
import { usePullToRefresh } from '@/shared/lib/offline/use-pull-to-refresh';
import { ScreenEnter } from '@/shared/ui/screen-enter';
import { isNotFoundError } from '@/shared/utils/handle-api-error';

import { FighterDetailsView } from './fighter-details-view';
import { FighterDetailsSkeleton } from './skeleton';

interface FighterDetailsPageProps {
    slug: string;
}

interface FighterDetailsContentProps {
    fighterDetails: FighterDetailsResponse;
    refetch: () => Promise<unknown>;
}

function FighterDetailsContent({
    fighterDetails,
    refetch,
}: FighterDetailsContentProps) {
    const { refreshing, onRefresh } = usePullToRefresh(refetch);

    return (
        <ScreenEnter>
            <ScrollView
                className="bg-background"
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                    />
                }
            >
                <View className="z-20 flex-col gap-10 px-6 pb-10">
                    <FighterDetailsView fighterDetails={fighterDetails} />
                </View>
            </ScrollView>
        </ScreenEnter>
    );
}

/**
 * Fighter screen: saved or fresh data wins over any error, so a failed
 * background refetch or an offline reopen keeps the page shown.
 */
export function FighterDetailsPage({ slug }: FighterDetailsPageProps) {
    const { data, error, fetchStatus, refetch } = useGetFighterDetails({
        fighterSlug: slug,
    });

    if (data) {
        return (
            <FighterDetailsContent
                fighterDetails={data.fighterDetails}
                refetch={refetch}
            />
        );
    }

    if (error) {
        if (isNotFoundError(error)) return <NotFoundView />;

        return (
            <RouteErrorView
                title="Unable to load fighter"
                description="Something went wrong while fetching fighter details."
                onRetry={() => void refetch()}
            />
        );
    }

    // Offline with nothing saved: the query waits instead of failing.
    if (fetchStatus === 'paused') {
        return (
            <RouteErrorView
                title="Unable to load fighter"
                description={OFFLINE_ACTION_MESSAGE}
                onRetry={() => void refetch()}
            />
        );
    }

    return <FighterDetailsSkeleton />;
}
