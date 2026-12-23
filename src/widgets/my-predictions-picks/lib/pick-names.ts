import type { UserPicksFight } from '@/entities/prediction';

import { getLastName } from '@/shared/lib/strings/get-last-name';
import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';

const UNKNOWN_NAME = 'TBA';

export function boutTitle(left: string | null, right: string | null): string {
    return `${getLastName(left)} vs. ${getLastName(right)}`;
}

export function pickedFighter(fight: UserPicksFight) {
    const { predictedWinnerId } = fight.prediction;
    return predictedWinnerId === fight.fighter2Card.id ? fight.fighter2Card : fight.fighter1Card;
}

export function initialsOf(fullName: string | null): string {
    return initialsFormatter(fullName?.trim() || UNKNOWN_NAME);
}
