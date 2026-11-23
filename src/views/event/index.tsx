import { NotFoundView } from '@/widgets/not-found';

import { useGetEventDetails } from '@/entities/event';

import { isNotFoundError } from '@/shared/api/handle-api-error';

import { EventScreen } from './ui/event-screen';
import { EventSkeleton } from './ui/event-skeleton';
import { EventUnavailable } from './ui/event-unavailable';

export function EventPage({ slug }: { slug: string }) {
    const { data, error, fetchStatus, refetch } = useGetEventDetails(slug);

    if (data) return <EventScreen event={data.event} />;

    if (error && isNotFoundError(error)) return <NotFoundView />;

    if (error || fetchStatus === 'paused') {
        return (
            <EventUnavailable
                offline={!error}
                error={error}
                onRetry={() => void refetch()}
            />
        );
    }

    return <EventSkeleton />;
}
