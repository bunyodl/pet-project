import { NotFoundView } from '@/widgets/not-found';

import { useGetEventFight } from '@/entities/event';

import { isNotFoundError } from '@/shared/api/handle-api-error';

import { FightError } from './fight-error';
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
            <FightError offline={false} onRetry={() => void refetch()} />
        );
    }

    if (fetchStatus === 'paused') {
        return <FightError offline onRetry={() => void refetch()} />;
    }

    return <FightSkeleton />;
}
