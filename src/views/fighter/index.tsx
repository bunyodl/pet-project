import { NotFoundView } from '@/widgets/not-found';

import { useGetFighterDetails } from '@/entities/fighter';

import { isNotFoundError } from '@/shared/api/handle-api-error';

import { FighterScreen } from './ui/fighter-screen';
import { FighterSkeleton } from './ui/fighter-skeleton';
import { FighterUnavailable } from './ui/fighter-unavailable';

export function FighterPage({ slug }: { slug: string }) {
    const { data, error, fetchStatus, refetch } = useGetFighterDetails({
        fighterSlug: slug,
    });

    if (data) {
        return (
            <FighterScreen details={data.fighterDetails} refetch={refetch} />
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
