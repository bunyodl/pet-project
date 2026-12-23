import { useHardwareBack } from '@/shared/hooks/use-hardware-back';
import { BottomSheet } from '@/shared/ui/bottom-sheet';
import type { FocusTarget } from '@/shared/ui/overlay-layer';

import type { ScoreDraft } from '../types/score-draft.type';
import type { FightRules, ScoreFightFighter } from '../types/score-fight.type';
import { ScoreFightContent } from './score-fight-content';

interface ScoreFightSheetProps {
    open: boolean;
    sessionKey: number;
    fightId: number;
    rules: FightRules;
    roundCount: number;
    fighters: readonly [ScoreFightFighter, ScoreFightFighter];
    scoreDraft: ScoreDraft;
    onClose: () => void;
    returnFocusRef?: FocusTarget;
}

export function ScoreFightSheet({
    open,
    sessionKey,
    onClose,
    returnFocusRef,
    ...content
}: ScoreFightSheetProps) {
    useHardwareBack(open, onClose);

    return (
        <BottomSheet
            open={open}
            onOpenChange={next => {
                if (!next) {
                    onClose();
                }
            }}
            returnFocusRef={returnFocusRef}
        >
            <ScoreFightContent key={sessionKey} onClose={onClose} {...content} />
        </BottomSheet>
    );
}
