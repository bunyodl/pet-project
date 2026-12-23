import type { ReactNode } from 'react';

import type { EventDetailsResponse } from '@/entities/event';

import type { FightDetailsResponse } from '@/shared/types/fight/fight-details-response.type';

import { buildPickLine } from '../lib/build-pick-line';
import { getFirstName } from '../lib/get-first-name';
import type { PendingPick } from '../types/pending-pick.type';
import type { ReadyPick } from '../types/predict-pick.type';
import { GuestSavedStep } from './guest-saved-step';
import { WaitingPickStep } from './waiting-pick-step';

interface GuestPickStepsProps {
    event: EventDetailsResponse;
    fight: FightDetailsResponse;
    savedPick: ReadyPick | null;
    firstName: string;
    waiting: PendingPick | null;
    sending: boolean;
    returnTo: string;
    socialSignIn?: ReactNode;
    onChange: () => void;
    onConfirm: () => void;
    onClose: () => void;
}

export function GuestPickSteps({
    event,
    fight,
    savedPick,
    firstName,
    waiting,
    sending,
    returnTo,
    socialSignIn,
    onChange,
    onConfirm,
    onClose,
}: GuestPickStepsProps) {
    const pick = savedPick ?? waiting;
    const pickLine = pick ? buildPickLine(fight, pick) : null;
    const winner = [fight.fighter1Card, fight.fighter2Card].find(({ id }) => id === pick?.winnerId);

    if (!pickLine || !winner) {
        return null;
    }

    if (savedPick) {
        return (
            <GuestSavedStep
                pickLine={pickLine}
                returnTo={returnTo}
                socialSignIn={socialSignIn}
                onClose={onClose}
            />
        );
    }

    return (
        <WaitingPickStep
            firstName={getFirstName(firstName)}
            winner={winner}
            pickLine={pickLine}
            detail={`${event.name} · ${fight.cardType}`}
            sending={sending}
            onChange={onChange}
            onConfirm={onConfirm}
        />
    );
}
