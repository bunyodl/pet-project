import {
    useGetFightPredictionStats,
    useGetUserEventPredictions,
} from '@/entities/prediction';

import { useNow } from '@/shared/hooks/use-now';

import { CLOCK_STEP_MS } from '../config/pick-rules';
import { isPickingClosed } from '../lib/is-picking-closed';
import type { useSheetContext } from '../model/hooks/use-sheet-context';
import type { PredictSheetProps } from '../types/predict-pick.type';
import { PickBody } from './pick-body';
import { ReadOnlyBody } from './read-only-body';

type SheetContent = NonNullable<ReturnType<typeof useSheetContext>>;

export function PredictSheetContent({
    event,
    fight,
    bouts,
    settings,
    onFightChange,
    onClose,
}: SheetContent & Omit<PredictSheetProps, 'fightId'>) {
    const now = useNow(CLOCK_STEP_MS);
    const { data: stats } = useGetFightPredictionStats(fight.id, true);
    const userPicksQuery = useGetUserEventPredictions(event.slug);
    const picks = userPicksQuery.data?.predictions ?? [];
    const picksSettled = !userPicksQuery.isLoading && !userPicksQuery.isError;

    if (isPickingClosed({ event, fight, now })) {
        return (
            <ReadOnlyBody
                fight={fight}
                saved={picks.find(({ fightId }) => fightId === fight.id)}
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
            onFightChange={onFightChange}
            onClose={onClose}
        />
    );
}
