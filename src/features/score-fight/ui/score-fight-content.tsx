import { useIsOnline } from '@/shared/hooks/use-is-online';

import { useAfterFightCard } from '../model/hooks/use-after-fight-card';
import { useLockCardAction } from '../model/hooks/use-lock-card-action';
import { useScoreFightDraft } from '../model/hooks/use-score-fight-draft';
import type { ScoreDraft } from '../types/score-draft.type';
import type { FightRules, ScoreFightFighter } from '../types/score-fight.type';
import { LockedCardView } from './locked-card-view';
import { ScoreFightEditor } from './score-fight-editor';

interface ScoreFightContentProps {
    fightId: number;
    rules: FightRules;
    roundCount: number;
    fighters: readonly [ScoreFightFighter, ScoreFightFighter];
    scoreDraft: ScoreDraft;
    onClose: () => void;
}

export function ScoreFightContent({
    fightId,
    rules,
    roundCount,
    fighters,
    scoreDraft,
    onClose,
}: ScoreFightContentProps) {
    const online = useIsOnline();
    const locked = useAfterFightCard(fightId);
    const lockCard = useLockCardAction(fightId);
    const draft = useScoreFightDraft(rules === 'rounds' ? roundCount : 0);

    if (locked) {
        return (
            <LockedCardView
                card={locked}
                fighters={fighters}
                scoreDraft={scoreDraft}
                onBack={onClose}
            />
        );
    }

    return (
        <ScoreFightEditor
            rules={rules}
            roundCount={roundCount}
            fighters={fighters}
            scoreDraft={scoreDraft}
            draft={draft}
            lockCard={lockCard}
            online={online}
        />
    );
}
