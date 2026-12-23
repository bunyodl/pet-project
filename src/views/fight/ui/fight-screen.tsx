import { NotFoundView } from '@/widgets/not-found';
import { OfflineScreen } from '@/widgets/offline-screen';
import { ServerErrorView } from '@/widgets/server-error';

import { useGetEventFight } from '@/entities/event';

import { isNotFoundError } from '@/shared/api/handle-api-error';

import { FightLoaded } from './fight-loaded';
import { FightSkeleton } from './fight-skeleton';

interface FightScreenProps {
    fightId: number;
}

export function FightScreen({ fightId }: FightScreenProps) {
    const { data, error, fetchStatus, refetch } = useGetEventFight(fightId);

    if (!Number.isInteger(fightId)) {
        return <NotFoundView />;
    }

    if (data) {
        return <FightLoaded fight={data.fight} refetchFight={refetch} />;
    }

    if (error) {
        return isNotFoundError(error) ? (
            <NotFoundView />
        ) : (
            <ServerErrorView error={error} onRetry={() => void refetch()} />
        );
    }

    if (fetchStatus === 'paused') {
        return <OfflineScreen onRetry={() => void refetch()} />;
    }

    return <FightSkeleton />;
}
