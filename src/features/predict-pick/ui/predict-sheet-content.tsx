import {
    useGetFightPredictionStats,
    useGetUserEventPredictions,
} from '@/entities/prediction';

import { routes } from '@/shared/config/routes';
import { useGetCurrentUser } from '@/shared/hooks/use-get-current-user';
import { useNow } from '@/shared/hooks/use-now';

import { CLOCK_STEP_MS } from '../config/pick-rules';
import { findNextBout } from '../lib/find-next-bout';
import { isPickingClosed } from '../lib/is-picking-closed';
import type { useSheetContext } from '../model/hooks/use-sheet-context';
import { useSheetStep } from '../model/hooks/use-sheet-step';
import type { PredictSheetProps } from '../types/predict-pick.type';
import { GuestPickSteps } from './guest-pick-steps';
import { PickBody } from './pick-body';
import { PickDoneStep } from './pick-done-step';
import { ReadOnlyBody } from './read-only-body';

type SheetContent = NonNullable<ReturnType<typeof useSheetContext>>;

export function PredictSheetContent({
    event,
    fight,
    bouts,
    settings,
    returnTo,
    socialSignIn,
    onFightChange,
    onClose,
}: SheetContent & Omit<PredictSheetProps, 'fightId'>) {
    const now = useNow(CLOCK_STEP_MS);
    const { data: user } = useGetCurrentUser();
    const { data: stats } = useGetFightPredictionStats(fight.id, true);
    const userPicksQuery = useGetUserEventPredictions(event.slug);
    const picks = userPicksQuery.data?.predictions ?? [];
    const picksSettled =
        user !== undefined &&
        !userPicksQuery.isLoading &&
        !userPicksQuery.isError;
    const saved = picks.find(({ fightId }) => fightId === fight.id);
    const flow = useSheetStep({
        event,
        fight,
        user,
        saved,
        vibration: settings.vibration,
        returnTo,
        onFightChange,
        onClose,
    });
    const { step, pending } = flow;

    if (step.kind === 'done') {
        const next = findNextBout({
            bouts,
            currentFightId: fight.id,
            pickedFightIds: new Set([
                fight.id,
                ...picks.map(({ fightId }) => fightId),
            ]),
        });
        return (
            <PickDoneStep
                fight={fight}
                stats={stats}
                winnerId={step.winnerId}
                firstPick={step.firstPick}
                hasNext={next !== null}
                onNext={() => next && onFightChange(next.fight.id)}
                onDone={onClose}
            />
        );
    }

    if (isPickingClosed({ event, fight, now })) {
        return <ReadOnlyBody fight={fight} saved={saved} onClose={onClose} />;
    }

    if (step.kind === 'saved' || (step.kind === 'waiting' && user && pending)) {
        return (
            <GuestPickSteps
                event={event}
                fight={fight}
                savedPick={step.kind === 'saved' ? step.pick : null}
                firstName={user?.name ?? ''}
                waiting={pending}
                sending={flow.sending}
                returnTo={returnTo ?? String(routes.fight(String(fight.id)))}
                socialSignIn={socialSignIn}
                onChange={flow.change}
                onConfirm={flow.confirm}
                onClose={onClose}
            />
        );
    }

    return (
        <PickBody
            event={event}
            fight={fight}
            bouts={bouts}
            stats={stats}
            picks={picks}
            picksSettled={picksSettled}
            now={now}
            settings={settings}
            initialChoice={
                pending
                    ? { winnerId: pending.winnerId, method: pending.method }
                    : undefined
            }
            sendingPick={flow.sending}
            onPickReady={flow.onPickReady}
            onFightChange={onFightChange}
            onClose={onClose}
        />
    );
}
