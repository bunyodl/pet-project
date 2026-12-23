import { buildBoutTag } from '../lib/build-bout-tag';
import { usePickActions } from '../model/hooks/use-pick-actions';
import type { PickBodyProps } from '../types/pick-body.type';
import { FighterOptions } from './fighter-options';
import { PickState } from './pick-state';
import { PredictHeader } from './predict-header';
import { SplitBlock } from './split-block';

export function PickBody(props: PickBodyProps) {
    const { event, fight, stats, settings, onClose } = props;
    const pick = usePickActions({
        event,
        fight,
        saved: props.picks.find(({ fightId }) => fightId === fight.id),
        initialChoice: props.initialChoice,
        vibration: settings.vibration,
        onPickReady: props.onPickReady,
    });
    const { locked } = pick.draft;
    const blind = settings.blindPick && !locked;

    return (
        <>
            <PredictHeader
                tag={buildBoutTag(fight)}
                title={locked ? 'Pick Saved' : 'Who You Got?'}
                onClose={onClose}
            />
            <FighterOptions
                fight={fight}
                stats={stats}
                blind={blind}
                selectedId={pick.choice.winnerId}
                onSelect={pick.chooseWinner}
            />
            <SplitBlock fight={fight} stats={stats} blind={blind} />
            <PickState {...props} pick={pick} />
        </>
    );
}
