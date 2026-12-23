import type { AfterFightCard } from '@/shared/api/mock/round-scoring/round-scoring';
import { useIsOnline } from '@/shared/hooks/use-is-online';
import { requireOnline } from '@/shared/lib/offline/require-online';
import { showToast } from '@/shared/ui/show-toast';

import { lockCardError } from '../lib/lock-card-error';
import { useAfterFightCard } from '../model/hooks/use-after-fight-card';
import { useLockAfterCard } from '../model/hooks/use-lock-after-card';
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

export function ScoreFightContent(props: ScoreFightContentProps) {
    const { fightId, rules, roundCount, fighters, scoreDraft, onClose } = props;
    const online = useIsOnline();
    const locked = useAfterFightCard(fightId);
    const lockCard = useLockAfterCard(fightId);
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

    function lock(card: AfterFightCard | null) {
        if (!card || !requireOnline()) {
            return;
        }
        lockCard.mutate(card, {
            onError: error => showToast({ message: lockCardError(error), tone: 'loss' }),
        });
    }

    return (
        <ScoreFightEditor
            rules={rules}
            roundCount={roundCount}
            fighters={fighters}
            scoreDraft={scoreDraft}
            draft={draft}
            online={online}
            locking={lockCard.isPending}
            onLock={lock}
        />
    );
}
