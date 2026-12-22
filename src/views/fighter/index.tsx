import { View } from 'react-native';

import { NotFoundView } from '@/widgets/not-found';

import { useGetFighterDetails } from '@/entities/fighter';

import { isNotFoundError } from '@/shared/api/handle-api-error';
import { OfflineUpdatedCaption } from '@/shared/ui/offline-banner';

import { FighterScreen } from './ui/fighter-screen';
import { FighterSkeleton } from './ui/fighter-skeleton';
import { FighterUnavailable } from './ui/fighter-unavailable';

export function FighterPage({ slug }: { slug: string }) {
    const { data, dataUpdatedAt, error, fetchStatus, refetch } =
        useGetFighterDetails({ fighterSlug: slug });

    if (data) {
        return (
            <View className="flex-1">
                <FighterScreen
                    details={data.fighterDetails}
                    refetch={refetch}
                />
                <OfflineUpdatedCaption
                    updatedAt={dataUpdatedAt}
                    className="py-2"
                />
            </View>
        );
    }

    if (error && isNotFoundError(error)) return <NotFoundView />;

    if (error || fetchStatus === 'paused') {
        return (
            <FighterUnavailable
                offline={!error}
                error={error}
                onRetry={() => void refetch()}
            />
        );
    }

    return <FighterSkeleton />;
}
