import { NotFoundView } from '@/widgets/not-found';

import { useGetEventFight } from '@/entities/event';

import { isNotFoundError } from '@/shared/api/handle-api-error';

import { useBackToFight } from '../model/hooks/use-back-to-fight';
import { ShareCardFight } from './share-card-fight';
import { ShareCardPending } from './share-card-pending';

export function ShareCardScreen({ fightId }: { fightId: number }) {
    const { data, error, fetchStatus, refetch } = useGetEventFight(fightId);
    const onBack = useBackToFight(fightId);

    if (!Number.isInteger(fightId)) {
        return <NotFoundView />;
    }
    if (data) {
        return <ShareCardFight fight={data.fight} onBack={onBack} />;
    }
    if (error && isNotFoundError(error)) {
        return <NotFoundView />;
    }

    const offline = fetchStatus === 'paused' ? 'offline' : null;

    return (
        <ShareCardPending
            failure={error ? 'error' : offline}
            onBack={onBack}
            onRetry={() => void refetch()}
        />
    );
}
