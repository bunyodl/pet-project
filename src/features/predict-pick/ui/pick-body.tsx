import type { EventDetailsResponse } from '@/entities/event';
import {
    type FightPredictionStats,
    getPredictionLockDate,
    isPredictionsLocked,
    type UserEventPrediction,
} from '@/entities/prediction';

import { track } from '@/shared/lib/analytics/analytics';
import { announce } from '@/shared/lib/announce';
import type { FightDetailsResponse } from '@/shared/types/fight/fight-details-response.type';

import { buildAgreementLine } from '../lib/build-agreement-line';
import { buildBoutTag } from '../lib/build-bout-tag';
import { buildCtaLabel } from '../lib/build-cta-label';
import { buildPickLine } from '../lib/build-pick-line';
import { findNextBout } from '../lib/find-next-bout';
import { getFighterShare } from '../lib/get-fighter-share';
import { usePickDraft } from '../model/hooks/use-pick-draft';
import { useSubmitPick } from '../model/hooks/use-submit-pick';
import type { PredictSettings, ReadyPick } from '../types/predict-pick.type';
import { ChoosingState } from './choosing-state';
import { FighterOptions } from './fighter-options';
import { LockedState } from './locked-state';
import { PredictHeader } from './predict-header';
import { SplitBlock } from './split-block';

type PickBodyProps = {
    event: EventDetailsResponse;
    fight: FightDetailsResponse;
    bouts: FightDetailsResponse[];
    stats: FightPredictionStats | undefined;
    picks: UserEventPrediction[];
    picksSettled: boolean;
    now: number;
    settings: PredictSettings;
    initialChoice?: ReadyPick;
    sendingPick?: boolean;
    onPickReady?: (pick: ReadyPick) => void;
    onFightChange: (fightId: number) => void;
    onClose: () => void;
};

export function PickBody({
    event,
    fight,
    bouts,
    stats,
    picks,
    picksSettled,
    now,
    settings,
    initialChoice,
    sendingPick = false,
    onPickReady,
    onFightChange,
    onClose,
}: PickBodyProps) {
    const saved = picks.find(({ fightId }) => fightId === fight.id);
    const draft = usePickDraft(saved, initialChoice);
    const { choice, locked } = draft;
    const pickLine = buildPickLine(fight, choice);
    const { submit, pending } = useSubmitPick({
        fightId: fight.id,
        saved,
        vibration: settings.vibration,
        onLocked: () => {
            draft.markLocked();
            announce(`Locked in: ${pickLine}`);
        },
    });
    const lockAt =
        getPredictionLockDate(event.startsAt, event.time)?.getTime() ?? null;
    const next = findNextBout({
        bouts,
        currentFightId: fight.id,
        pickedFightIds: new Set(picks.map(({ fightId }) => fightId)),
    });
    const bout = { event_id: event.id, bout_id: fight.id };
    const chooseWinner = (winnerId: number) => {
        if (choice.winnerId === null) track('pick_start', bout);
        draft.chooseWinner(winnerId);
    };
    const lockIn = () => {
        const closed = isPredictionsLocked({
            startsAt: event.startsAt,
            eventTime: event.time,
            now: new Date(Date.now()),
        });
        if (closed || choice.winnerId === null || choice.method === null) {
            return;
        }
        const pick = { winnerId: choice.winnerId, method: choice.method };
        track('pick_submit', { ...bout, method: pick.method });
        if (onPickReady) onPickReady(pick);
        else submit(pick);
    };

    return (
        <>
            <PredictHeader
                tag={buildBoutTag(fight)}
                title={locked ? 'Pick Saved' : 'Who You Got?'}
                onClose={onClose}
            />
            <FighterOptions
                fight={fight}
                underdogId={stats?.underdogFighterId ?? null}
                selectedId={choice.winnerId}
                onSelect={chooseWinner}
            />
            <SplitBlock
                fight={fight}
                stats={stats}
                blind={settings.blindPick && !locked}
            />
            {locked && pickLine ? (
                <LockedState
                    pickLine={pickLine}
                    agreement={buildAgreementLine(
                        choice.winnerId === null
                            ? null
                            : getFighterShare(stats, choice.winnerId),
                    )}
                    nextLabel={next?.label ?? null}
                    onEdit={draft.edit}
                    onNext={() => next && onFightChange(next.fight.id)}
                    onDone={onClose}
                />
            ) : (
                <ChoosingState
                    method={choice.method}
                    underdogPicked={
                        choice.winnerId !== null &&
                        choice.winnerId === stats?.underdogFighterId
                    }
                    ctaLabel={buildCtaLabel(fight, choice)}
                    pickLine={pickLine}
                    lockAt={lockAt}
                    now={now}
                    confirm={settings.confirmBeforeSubmitting}
                    pending={pending || sendingPick}
                    picksSettled={picksSettled}
                    onMethod={draft.chooseMethod}
                    onLockIn={lockIn}
                />
            )}
        </>
    );
}
