import { useHardwareBack } from '@/shared/hooks/use-hardware-back';
import { BottomSheet } from '@/shared/ui/bottom-sheet';

import { SHEET_CLASS } from '../config/pick-rules';
import { useSheetContext } from '../model/hooks/use-sheet-context';
import type { PredictSheetProps } from '../types/predict-pick.type';
import { PredictSheetContent } from './predict-sheet-content';

export function PredictSheet({
    fightId,
    eventSlug = null,
    onFightChange,
    onClose,
    settings,
    returnTo,
    socialSignIn,
}: PredictSheetProps) {
    const content = useSheetContext(fightId, eventSlug);
    useHardwareBack(content !== null, onClose);

    if (!content) {
        return null;
    }

    return (
        <BottomSheet
            open
            onOpenChange={next => {
                if (!next) {
                    onClose();
                }
            }}
            className={SHEET_CLASS}
        >
            <PredictSheetContent
                key={content.fight.id}
                {...content}
                settings={settings}
                returnTo={returnTo}
                socialSignIn={socialSignIn}
                onFightChange={onFightChange}
                onClose={onClose}
            />
        </BottomSheet>
    );
}
