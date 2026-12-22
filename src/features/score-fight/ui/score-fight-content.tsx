import { useState } from 'react';
import { toast } from 'sonner-native';

import { useIsOnline } from '@/shared/hooks/use-is-online';
import { requireOnline } from '@/shared/lib/offline/require-online';

import { CARD_LOCKED_MESSAGE } from '../config/score-fight';
import { nextStep } from '../lib/next-step';
import { pickedRounds } from '../lib/picked-rounds';
import { toAfterCard } from '../lib/to-after-card';
import { useAfterFightCard } from '../model/hooks/use-after-fight-card';
import { useLockAfterCard } from '../model/hooks/use-lock-after-card';
import { useScoreFightDraft } from '../model/hooks/use-score-fight-draft';
import type { ScoreDraft } from '../types/score-draft.type';
import type { FightRules, ScoreFightFighter } from '../types/score-fight.type';
import { FighterChoice } from './fighter-choice';
import { LockCardCta } from './lock-card-cta';
import { LockCardDialog } from './lock-card-dialog';
import { LockedCardView } from './locked-card-view';
import { RoundStep } from './round-step';
import { RoundStepper } from './round-stepper';
import { ScoreFightHeader } from './score-fight-header';

type ScoreFightContentProps = {
    fightId: number;
    rules: FightRules;
    roundCount: number;
    fighters: readonly [ScoreFightFighter, ScoreFightFighter];
    scoreDraft: ScoreDraft;
    onClose: () => void;
};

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
    const lockCard = useLockAfterCard(fightId);
    const draft = useScoreFightDraft(rules === 'rounds' ? roundCount : 0);
    const [confirming, setConfirming] = useState(false);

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

    const card = toAfterCard({
        rules,
        picks: draft.picks,
        verdict: draft.verdict,
    });
    const scored = scoreDraft(pickedRounds(draft.picks));
    const step = nextStep({
        cardReady: card !== null,
        current: draft.current,
        round: draft.round,
        roundCount,
    });
    const verdictName = draft.verdict
        ? fighters[draft.verdict === 'left' ? 0 : 1].name
        : null;
    const label = {
        lock:
            rules === 'fight'
                ? `Lock Verdict: ${verdictName}`
                : `Lock Card: ${scored.totalLabel}`,
        'next-round': `Next: Round ${draft.round + 1}`,
        pick: rules === 'fight' ? 'Lock Verdict' : 'Lock Card',
    }[step];

    function lock() {
        setConfirming(false);
        if (!card || !requireOnline()) return;
        lockCard.mutate(card, {
            onError: error =>
                toast.error(
                    error.message === CARD_LOCKED_MESSAGE
                        ? CARD_LOCKED_MESSAGE
                        : 'Could not lock the card. Please try again.',
                ),
        });
    }

    return (
        <>
            <ScoreFightHeader fighters={fighters} title="Score This Fight" />
            {rules === 'fight' ? (
                <FighterChoice
                    question="Who won the fight?"
                    fighters={fighters}
                    winner={draft.verdict}
                    onChange={draft.setVerdict}
                />
            ) : (
                <>
                    <RoundStepper
                        round={draft.round}
                        roundCount={roundCount}
                        scoredRounds={scored.rounds.length}
                        totalLabel={scored.totalLabel}
                        onGoTo={draft.goTo}
                    />
                    <RoundStep
                        fighters={fighters}
                        pick={draft.current}
                        note={
                            scored.rounds.find(
                                entry => entry.round === draft.round,
                            )?.note ?? null
                        }
                        onPick={draft.pick}
                    />
                </>
            )}
            <LockCardCta
                label={label}
                ready={step !== 'pick'}
                online={online || step === 'next-round'}
                loading={lockCard.isPending}
                onPress={() =>
                    step === 'next-round'
                        ? draft.goTo(draft.round + 1)
                        : setConfirming(true)
                }
            />
            <LockCardDialog
                open={confirming}
                onOpenChange={setConfirming}
                onConfirm={lock}
            />
        </>
    );
}
