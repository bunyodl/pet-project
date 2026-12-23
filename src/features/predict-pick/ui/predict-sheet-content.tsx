import { isPickingClosed } from '../lib/is-picking-closed';
import { usePredictSheetFlow } from '../model/hooks/use-predict-sheet-flow';
import type { PredictSheetContentProps } from '../types/predict-sheet-content.type';
import { ReadOnlyBody } from './read-only-body';
import { SheetDoneStep } from './sheet-done-step';
import { SheetPickStep } from './sheet-pick-step';

export function PredictSheetContent(props: PredictSheetContentProps) {
    const { event, fight, onClose } = props;
    const sheet = usePredictSheetFlow(props);
    const { step } = sheet.flow;

    if (step.kind === 'done') {
        return (
            <SheetDoneStep
                fight={fight}
                bouts={props.bouts}
                picks={sheet.picks}
                stats={sheet.stats}
                winnerId={step.winnerId}
                firstPick={step.firstPick}
                onFightChange={props.onFightChange}
                onClose={onClose}
            />
        );
    }

    if (isPickingClosed({ event, fight, now: sheet.now })) {
        return <ReadOnlyBody fight={fight} saved={sheet.saved} onClose={onClose} />;
    }

    return <SheetPickStep {...props} sheet={sheet} />;
}
