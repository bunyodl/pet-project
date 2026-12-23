import type { RoundScoringState } from '@/shared/api/mock/round-scoring/round-scoring';
import { useHardwareBack } from '@/shared/hooks/use-hardware-back';
import { BottomSheet } from '@/shared/ui/bottom-sheet';

import { useScoreRound } from '../model/hooks/use-score-round';
import type { RoundFighter } from '../types/round-score.type';
import { ScoreRoundContent } from './score-round-content';

interface ScoreRoundSheetProps {
    fightId: number;
    roundCount: number;
    fighters: readonly [RoundFighter, RoundFighter];
    state: RoundScoringState;
    scoreBlind: boolean;
}

export function ScoreRoundSheet({ fightId, ...content }: ScoreRoundSheetProps) {
    const { target, close } = useScoreRound();
    const forThisFight = target !== null && target.fightId === fightId;
    const open = forThisFight && target.isOpen;
    useHardwareBack(open, close);

    return (
        <BottomSheet
            open={open}
            onOpenChange={next => {
                if (!next) {
                    close();
                }
            }}
            returnFocusRef={forThisFight ? target.opener : undefined}
        >
            {forThisFight ? (
                <ScoreRoundContent
                    key={target.version}
                    fightId={fightId}
                    round={target.round}
                    onClose={close}
                    {...content}
                />
            ) : null}
        </BottomSheet>
    );
}
