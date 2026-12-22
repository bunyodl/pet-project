import {
    useGetFightPredictionStats,
    useGetUserEventPredictions,
} from '@/entities/prediction';

import { useHardwareBack } from '@/shared/hooks/use-hardware-back';
import { useNow } from '@/shared/hooks/use-now';
import { BottomSheet } from '@/shared/ui/bottom-sheet';

import { CLOCK_STEP_MS, SHEET_CLASS } from '../config/predict-pick.config';
import { isPickingClosed } from '../lib/is-picking-closed';
import { useSheetContext } from '../model/hooks/use-sheet-context';
import type { PredictSheetProps } from '../types/predict-pick.type';
import { PickBody } from './pick-body';
import { ReadOnlyBody } from './read-only-body';

type SheetContent = NonNullable<ReturnType<typeof useSheetContext>>;

function PredictSheetContent({
    event,
    fight,
    bouts,
    settings,
    onFightChange,
    onClose,
}: SheetContent & Omit<PredictSheetProps, 'fightId'>) {
    const now = useNow(CLOCK_STEP_MS);
    const { data: stats } = useGetFightPredictionStats(fight.id, true);
    const { data: userPicks } = useGetUserEventPredictions(event.slug);
    const picks = userPicks?.predictions ?? [];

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
            now={now}
            settings={settings}
            onFightChange={onFightChange}
            onClose={onClose}
        />
    );
}

export function PredictSheet({
    fightId,
    onFightChange,
    onClose,
    settings,
}: PredictSheetProps) {
    const content = useSheetContext(fightId);
    useHardwareBack(content !== null, onClose);

    if (!content) return null;

    return (
        <BottomSheet
            open
            onOpenChange={next => {
                if (!next) onClose();
            }}
            className={SHEET_CLASS}
        >
            <PredictSheetContent
                key={content.fight.id}
                {...content}
                settings={settings}
                onFightChange={onFightChange}
                onClose={onClose}
            />
        </BottomSheet>
    );
}
