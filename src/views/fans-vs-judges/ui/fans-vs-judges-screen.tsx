import { Redirect } from 'expo-router';

import { NotFoundView } from '@/widgets/not-found';

import { useGetEventFight } from '@/entities/event';

import { isNotFoundError } from '@/shared/api/handle-api-error';
import { routes } from '@/shared/config/routes';

import { toFightSummary } from '../lib/to-fight-summary';
import { FansVsJudgesLoaded } from './fans-vs-judges-loaded';
import { FansVsJudgesPending } from './fans-vs-judges-pending';

export function FansVsJudgesScreen({ fightId }: { fightId: number }) {
    const { data, error, fetchStatus, refetch } = useGetEventFight(fightId);

    if (!Number.isInteger(fightId)) {
        return <NotFoundView />;
    }

    if (data) {
        const summary = toFightSummary(data.fight);
        if (!summary) {
            return <Redirect href={routes.fight(String(fightId))} />;
        }
        return <FansVsJudgesLoaded summary={summary} />;
    }

    if (error && isNotFoundError(error)) {
        return <NotFoundView />;
    }

    const offline = fetchStatus === 'paused' ? 'offline' : null;

    return (
        <FansVsJudgesPending
            fightId={fightId}
            failure={error ? 'error' : offline}
            onRetry={() => void refetch()}
        />
    );
}
