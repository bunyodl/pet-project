import { routes } from '@/shared/config/routes';

import type { usePredictSheetFlow } from '../model/hooks/use-predict-sheet-flow';
import type { PredictSheetContentProps } from '../types/predict-sheet-content.type';
import { GuestPickSteps } from './guest-pick-steps';
import { PickBody } from './pick-body';

type SheetPickStepProps = PredictSheetContentProps & {
    sheet: ReturnType<typeof usePredictSheetFlow>;
};

export function SheetPickStep({ sheet, ...props }: SheetPickStepProps) {
    const { event, fight, onFightChange, onClose } = props;
    const { flow, user } = sheet;
    const { step, pending } = flow;

    if (step.kind === 'saved' || (step.kind === 'waiting' && user && pending)) {
        return (
            <GuestPickSteps
                event={event}
                fight={fight}
                savedPick={step.kind === 'saved' ? step.pick : null}
                firstName={user?.name ?? ''}
                waiting={pending}
                sending={flow.sending}
                returnTo={props.returnTo ?? String(routes.fight(String(fight.id)))}
                socialSignIn={props.socialSignIn}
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
            bouts={props.bouts}
            stats={sheet.stats}
            picks={sheet.picks}
            picksSettled={sheet.picksSettled}
            now={sheet.now}
            settings={props.settings}
            initialChoice={
                pending ? { winnerId: pending.winnerId, method: pending.method } : undefined
            }
            sendingPick={flow.sending}
            onPickReady={flow.onPickReady}
            onFightChange={onFightChange}
            onClose={onClose}
        />
    );
}
