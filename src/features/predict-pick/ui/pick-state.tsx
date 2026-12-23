import { getPredictionLockDate } from '@/entities/prediction';

import { buildCtaLabel } from '../lib/build-cta-label';
import type { usePickActions } from '../model/hooks/use-pick-actions';
import type { PickBodyProps } from '../types/pick-body.type';
import { ChoosingState } from './choosing-state';
import { LockedPick } from './locked-pick';

interface PickStateProps extends PickBodyProps {
    pick: ReturnType<typeof usePickActions>;
}

export function PickState({ pick, sendingPick = false, ...props }: PickStateProps) {
    const { event, fight, stats } = props;
    const { choice, pickLine } = pick;

    if (pick.draft.locked && pickLine) {
        return (
            <LockedPick
                pickLine={pickLine}
                winnerId={choice.winnerId}
                fight={fight}
                bouts={props.bouts}
                picks={props.picks}
                stats={stats}
                onEdit={pick.draft.edit}
                onFightChange={props.onFightChange}
                onClose={props.onClose}
            />
        );
    }
    return (
        <ChoosingState
            method={choice.method}
            underdogPicked={
                choice.winnerId !== null && choice.winnerId === stats?.underdogFighterId
            }
            ctaLabel={buildCtaLabel(fight, choice)}
            pickLine={pickLine}
            lockAt={getPredictionLockDate(event.startsAt, event.time)?.getTime() ?? null}
            now={props.now}
            confirm={props.settings.confirmBeforeSubmitting}
            pending={pick.pending || sendingPick}
            picksSettled={props.picksSettled}
            onMethod={pick.draft.chooseMethod}
            onLockIn={pick.lockIn}
        />
    );
}
