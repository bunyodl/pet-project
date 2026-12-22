import type { UserPicksFight } from '@/entities/prediction';

import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';

const UNKNOWN_NAME = 'TBA';

export function lastName(fullName: string | null): string {
    const name = fullName?.trim();
    return name ? (name.split(/\s+/).pop() ?? name) : UNKNOWN_NAME;
}

export function boutTitle(left: string | null, right: string | null): string {
    return `${lastName(left)} vs. ${lastName(right)}`;
}

export function pickedFighter(fight: UserPicksFight) {
    const { predictedWinnerId } = fight.prediction;
    return predictedWinnerId === fight.fighter2Card.id
        ? fight.fighter2Card
        : fight.fighter1Card;
}

export function initialsOf(fullName: string | null): string {
    return initialsFormatter(fullName?.trim() || UNKNOWN_NAME);
}
